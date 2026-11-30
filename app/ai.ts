"use server";

import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { userToday } from "@/lib/today";

/**
 * The one place this app uses a model: turning a task the user typed into
 * small concrete steps. It never chats, never sees check-ins or anything
 * personal beyond the task text, and is off unless ANTHROPIC_API_KEY is set.
 */

const DAILY_LIMIT = 20;

const StepsSchema = z.object({
  steps: z
    .array(
      z.object({
        text: z.string().describe("One concrete, observable action, under 12 words, starting with a verb"),
        hint: z.string().describe("A short tip that makes the step easier, under 8 words"),
      }),
    )
    .min(3)
    .max(6),
});

const SYSTEM = `You break a task into small, concrete steps for someone who finds it hard to start (ADHD, low mood, overwhelm).
Rules:
- 3 to 6 steps. The first step must take under two minutes and be physical or visible (open, find, put, write one line).
- Each step is one observable action starting with a verb. No vague steps like "focus" or "get motivated".
- Plain, kind, everyday language. No therapy talk, no advice beyond the task, no judgement.
- Use the user's own words for the task. If the task text is not a task (for example it describes distress or risk), return three gentle steps: pause, breathe slowly for one minute, and open the app's "Help now" button.`;

export type SplitResult = { ok: true; steps: { text: string; hint: string }[] } | { ok: false; error: string };

export async function aiAvailable(): Promise<boolean> {
  return !!process.env.ANTHROPIC_API_KEY;
}

export async function splitTask(input: { goal: string; blocker?: string | null }): Promise<SplitResult> {
  if (!process.env.ANTHROPIC_API_KEY) return { ok: false, error: "unavailable" };
  const goal = String(input.goal ?? "").trim().slice(0, 200);
  if (!goal) return { ok: false, error: "empty" };

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "auth" };

  // A small daily cap per person keeps a charity's bill predictable.
  const { count } = await supabase
    .from("entries")
    .select("id", { count: "exact", head: true })
    .eq("kind", "ai-split")
    .eq("day", userToday());
  if ((count ?? 0) >= DAILY_LIMIT) return { ok: false, error: "limit" };

  try {
    const client = new Anthropic();
    const response = await client.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 2000,
      output_config: { effort: "low", format: zodOutputFormat(StepsSchema) },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `Task: ${goal}${input.blocker ? `\nWhat's in the way: ${String(input.blocker).slice(0, 60)}` : ""}`,
        },
      ],
    });
    if (response.stop_reason === "refusal" || !response.parsed_output) return { ok: false, error: "unavailable" };
    // Count the call; the task text itself is not stored.
    await supabase.from("entries").insert({ day: userToday(), kind: "ai-split", data: {} });
    return { ok: true, steps: response.parsed_output.steps };
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return { ok: false, error: "busy" };
    return { ok: false, error: "unavailable" };
  }
}
