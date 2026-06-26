import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { analyzeMoodEntry } from "@/lib/ai/engine";

export async function POST(request: NextRequest) {
  try {
    const { title, content, is_gratitude } = await request.json();

    if (!content?.trim()) {
      return NextResponse.json({ error: "Content required" }, { status: 400 });
    }

    const analysis = await analyzeMoodEntry(content);

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data, error } = await supabase
        .from("journal_entries")
        .insert({
          user_id: user.id,
          title: title || null,
          content,
          mood_score: analysis.mood_score,
          emotions: analysis.emotions,
          ai_summary: analysis.summary,
          ai_insights: analysis.insights,
          is_gratitude: is_gratitude || analysis.gratitude_detected,
        })
        .select()
        .single();

      if (error) throw error;

      return NextResponse.json({
        ...data,
        insights: analysis.insights,
        summary: analysis.summary,
      });
    }

    return NextResponse.json({
      insights: analysis.insights,
      summary: analysis.summary,
      mood_score: analysis.mood_score,
      emotions: analysis.emotions,
    });
  } catch (error) {
    console.error("Journal error:", error);
    return NextResponse.json(
      { error: "Failed to save journal entry" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("journal_entries")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
