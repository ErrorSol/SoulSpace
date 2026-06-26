import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { mood_score, emotions, notes } = await request.json();

    if (!mood_score || mood_score < 1 || mood_score > 10) {
      return NextResponse.json(
        { error: "Mood score must be between 1 and 10" },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ success: true, demo: true });
    }

    const { data, error } = await supabase
      .from("mood_logs")
      .insert({
        user_id: user.id,
        mood_score,
        emotions: emotions ?? [],
        notes: notes || null,
      })
      .select()
      .single();

    if (error) throw error;

    const { data: profile } = await supabase
      .from("profiles")
      .select("twin_data, emotional_score")
      .eq("user_id", user.id)
      .single();

    if (profile) {
      const twinData = profile.twin_data as Record<string, unknown>;
      const happiness = Math.min(100, mood_score * 10);
      const stress = Math.max(0, 100 - mood_score * 10);

      await supabase
        .from("profiles")
        .update({
          emotional_score: mood_score * 10,
          twin_data: {
            ...twinData,
            happiness,
            stress,
            history: [
              ...((twinData.history as unknown[]) ?? []).slice(-29),
              {
                date: new Date().toISOString(),
                happiness,
                stress,
                mood_score,
              },
            ],
          },
          last_check_in: new Date().toISOString(),
        })
        .eq("user_id", user.id);
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Mood log error:", error);
    return NextResponse.json(
      { error: "Failed to log mood" },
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
    .from("mood_logs")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
