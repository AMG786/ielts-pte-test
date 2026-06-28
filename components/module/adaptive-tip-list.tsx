import { Lightbulb, Sparkles } from "lucide-react";
import type { AdaptiveTip } from "@/lib/types/domain";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AdaptiveTipListProps {
  tips: AdaptiveTip[];
}

export function AdaptiveTipList({ tips }: AdaptiveTipListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-4 w-4 text-primary" strokeWidth={1.8} />
          Adaptive Tips (Rule-Based)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tips.map((tip) => (
          <div key={tip.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Lightbulb className="h-4 w-4 text-primary" strokeWidth={1.8} />
                {tip.title}
              </div>
              <Badge variant="secondary">{tip.module}</Badge>
            </div>
            <p className="text-sm text-slate-700">{tip.description}</p>
            <p className="mt-2 text-xs text-slate-700">Pack: {tip.pack}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
