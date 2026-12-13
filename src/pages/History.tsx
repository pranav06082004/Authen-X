import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";

const History = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/auth");
      return;
    }

    fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    try {
      const { data, error } = await supabase
        .from('analyses')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAnalyses(data || []);
    } catch (error: any) {
      toast.error("Failed to load history");
    } finally {
      setIsLoading(false);
    }
  };

  const getVerdictDisplay = (verdict: string) => {
    switch (verdict) {
      case 'REAL':
        return { icon: <CheckCircle2 className="h-5 w-5 text-success" />, label: 'Likely Real' };
      case 'FAKE':
        return { icon: <XCircle className="h-5 w-5 text-warning" />, label: 'Likely Fake' };
      case 'AUTHENTIC':
        return { icon: <CheckCircle2 className="h-5 w-5 text-success" />, label: 'Image: Looks Authentic' };
      case 'LIKELY_MANIPULATED':
        return { icon: <XCircle className="h-5 w-5 text-warning" />, label: 'Image: Likely Doctored' };
      case 'MATCH':
        return { icon: <CheckCircle2 className="h-5 w-5 text-success" />, label: 'Story context: Image appears consistent' };
      case 'MISMATCH':
        return { icon: <XCircle className="h-5 w-5 text-warning" />, label: 'Story context: Possible mismatch' };
      default:
        return { icon: <HelpCircle className="h-5 w-5 text-uncertain" />, label: 'Uncertain' };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar variant="back" />

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 glow-text">Analysis History</h1>
          <p className="text-muted-foreground mb-8">
            View all your previous news analysis results
          </p>

          {isLoading ? (
            <Card className="glass-card">
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">Loading history...</p>
              </CardContent>
            </Card>
          ) : analyses.length === 0 ? (
            <Card className="glass-card">
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">
                  No analyses yet. Start by analyzing some news!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {analyses.map((analysis) => (
                <Card key={analysis.id} className="glass-card">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getVerdictDisplay(analysis.result).icon}
                        <div>
                          <CardTitle className="text-lg">{getVerdictDisplay(analysis.result).label}</CardTitle>
                          <CardDescription>
                            {new Date(analysis.created_at).toLocaleString()}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        {analysis.confidence.toFixed(1)}% confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {analysis.context_match ? (
                      <div className="grid gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                        {analysis.input_url && (
                          <img
                            src={analysis.input_url}
                            alt="Image checked against the story"
                            className="aspect-video w-full rounded-md border border-border/60 bg-muted/20 object-contain"
                            loading="lazy"
                          />
                        )}
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-primary">Story or incident compared</p>
                          {analysis.input_text && (
                            <p className="text-sm text-muted-foreground line-clamp-3">{analysis.input_text}</p>
                          )}
                          {typeof analysis.context_match.summary === 'string' && (
                            <p className="text-sm leading-relaxed">{analysis.context_match.summary}</p>
                          )}
                          {Array.isArray(analysis.context_match.observations) && analysis.context_match.observations.length > 0 && (
                            <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                              {analysis.context_match.observations.slice(0, 3).map((observation: string, idx: number) => (
                                <li key={idx}>{observation}</li>
                              ))}
                            </ul>
                          )}
                          {typeof analysis.context_match.limitations === 'string' && (
                            <p className="text-xs leading-relaxed text-muted-foreground">{analysis.context_match.limitations}</p>
                          )}
                        </div>
                      </div>
                    ) : analysis.input_text && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {analysis.input_text}
                      </p>
                    )}
                    {!analysis.context_match && analysis.input_url && (
                      <p className="text-sm text-secondary mb-3 truncate">
                        URL: {analysis.input_url}
                      </p>
                    )}
                    {!analysis.context_match && analysis.key_phrases && analysis.key_phrases.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {analysis.key_phrases.map((phrase: string, idx: number) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {phrase}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;