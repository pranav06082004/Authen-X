import { AlertTriangle, CheckCircle2, HelpCircle, Link2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export interface ContextMatchResultData {
  kind: "context_match";
  verdict: "MATCH" | "MISMATCH" | "UNCERTAIN";
  confidence: number;
  summary: string;
  observations: string[];
  limitations: string;
}

interface ContextMatchResultProps {
  result: ContextMatchResultData;
  imageUrl: string;
}

const verdictStyles = {
  MATCH: {
    label: "Image appears consistent with the story",
    tone: "text-success",
    border: "border-success/30",
    badge: "border-success/30 bg-success/10 text-success",
    Icon: CheckCircle2,
  },
  MISMATCH: {
    label: "Possible context mismatch",
    tone: "text-destructive",
    border: "border-destructive/30",
    badge: "border-destructive/30 bg-destructive/10 text-destructive",
    Icon: XCircle,
  },
  UNCERTAIN: {
    label: "Image–story match is uncertain",
    tone: "text-warning",
    border: "border-warning/30",
    badge: "border-warning/30 bg-warning/10 text-warning",
    Icon: HelpCircle,
  },
} as const;

const ContextMatchResult = ({ result, imageUrl }: ContextMatchResultProps) => {
  const config = verdictStyles[result.verdict] ?? verdictStyles.UNCERTAIN;
  const Icon = config.Icon;

  return (
    <div className="space-y-5 animate-fade-in">
      <Card className={`glass-card border-2 ${config.border}`}>
        <CardHeader>
          <CardTitle className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${config.border}`}>
              <Icon className={`h-6 w-6 ${config.tone}`} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className={`block text-xl font-bold sm:text-2xl ${config.tone}`}>{config.label}</span>
              <span className="mt-1 block text-sm font-normal text-muted-foreground">
                Context comparison · not an image-authenticity verdict
              </span>
            </span>
            <Badge variant="outline" className={config.badge}>{result.verdict}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
            <div className="overflow-hidden rounded-lg border border-border/60 bg-muted/20">
              <img src={imageUrl} alt="Image compared with the news story" className="max-h-72 w-full object-contain" />
            </div>
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-foreground">{result.summary}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Link2 className="h-4 w-4 text-primary" aria-hidden="true" />
                    Context match confidence
                  </span>
                  <span className={`text-xl font-bold ${config.tone}`}>{Math.round(result.confidence)}%</span>
                </div>
                <Progress value={result.confidence} className="h-2.5" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  A cautious estimate of whether the visible scene fits the supplied story—not a probability that the news is true.
                </p>
              </div>
            </div>
          </div>

          {result.observations.length > 0 && (
            <section className="space-y-2">
              <h3 className="text-sm font-semibold">What we compared</h3>
              <ul className="space-y-2">
                {result.observations.map((observation, index) => (
                  <li key={index} className="rounded-md border border-border/60 bg-muted/20 px-3 py-2 text-sm leading-relaxed text-muted-foreground">
                    {observation}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </CardContent>
      </Card>

      <Card className="glass-card border border-warning/30 bg-warning/5">
        <CardContent className="flex items-start gap-3 pt-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-sm font-semibold">What this result cannot confirm</p>
            <p className="text-xs leading-relaxed text-muted-foreground">{result.limitations}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContextMatchResult;