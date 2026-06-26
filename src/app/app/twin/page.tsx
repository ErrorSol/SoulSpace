"use client";

import { AppHeader } from "@/components/app/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TWIN_DIMENSIONS } from "@/lib/constants";
import { useSoulSpace } from "@/lib/storage/store";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from "recharts";

export default function TwinPage() {
  const twinData = useSoulSpace((s) => s.twinData);

  const currentTwin = TWIN_DIMENSIONS.map((d) => ({
    dimension: d.label,
    value: twinData[d.key as keyof typeof twinData] as number,
  }));

  return (
    <div>
      <AppHeader title="Emotional Digital Twin" />

      <div className="grid md:grid-cols-2 gap-6">
        <Card glow>
          <CardHeader>
            <CardTitle className="text-base">Current State</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={currentTwin}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="dimension" stroke="#71717A" fontSize={11} />
                <Radar dataKey="value" stroke="#6D5EF5" fill="#6D5EF5" fillOpacity={0.3} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dimension Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {TWIN_DIMENSIONS.map((dim) => {
              const value = twinData[dim.key as keyof typeof twinData] as number;
              return (
                <div key={dim.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{dim.label}</span>
                    <span style={{ color: dim.color }}>{value}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${value}%`, backgroundColor: dim.color }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
