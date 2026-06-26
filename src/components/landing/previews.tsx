"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";

const moodData = [
  { day: "Mon", mood: 4 },
  { day: "Tue", mood: 5 },
  { day: "Wed", mood: 3 },
  { day: "Thu", mood: 6 },
  { day: "Fri", mood: 7 },
  { day: "Sat", mood: 8 },
  { day: "Sun", mood: 7 },
];

const twinData = [
  { dimension: "Stress", value: 35 },
  { dimension: "Confidence", value: 72 },
  { dimension: "Energy", value: 65 },
  { dimension: "Happiness", value: 68 },
  { dimension: "Social", value: 55 },
  { dimension: "Motivation", value: 78 },
];

export function MoodPreview() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Track your <span className="gradient-text">emotional journey</span>
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            Daily mood logging with voice notes, weekly analytics, and beautiful
            visualizations that help you understand your patterns.
          </p>
          <div className="flex flex-wrap gap-2">
            {["😊 Happy", "😌 Calm", "😰 Anxious", "🌟 Hopeful", "🙏 Grateful"].map(
              (e) => (
                <span key={e} className="glass rounded-full px-3 py-1 text-xs">
                  {e}
                </span>
              )
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Card glow>
            <CardHeader>
              <CardTitle className="text-base">Weekly Mood Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={moodData}>
                  <defs>
                    <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#6D5EF5" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#6D5EF5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#71717A" fontSize={12} />
                  <YAxis domain={[0, 10]} stroke="#71717A" fontSize={12} />
                  <Area
                    type="monotone"
                    dataKey="mood"
                    stroke="#6D5EF5"
                    fill="url(#moodGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export function JournalPreview() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <Card glow>
            <CardHeader>
              <CardTitle className="text-base">Emotional Digital Twin</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={twinData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis
                    dataKey="dimension"
                    stroke="#71717A"
                    fontSize={11}
                  />
                  <Radar
                    dataKey="value"
                    stroke="#6D5EF5"
                    fill="#6D5EF5"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            See your <span className="gradient-text">inner landscape</span>
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            Your Emotional Digital Twin visualizes stress, confidence, energy,
            and more — so you can see growth happening, even when it feels invisible.
          </p>
          <Card>
            <CardContent className="pt-4">
              <p className="text-sm italic text-muted mb-2">AI Insight</p>
              <p className="text-sm leading-relaxed">
                &ldquo;Your confidence has grown 23% this month. The pattern
                shows that social connections on weekends strongly correlate
                with your happiness scores.&rdquo;
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
