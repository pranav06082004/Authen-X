import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Image, Link2, ScanSearch, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import AnalysisResult from "@/components/AnalysisResult";
import MediaAnalysisResult from "@/components/MediaAnalysisResult";
import ContextMatchResult from "@/components/ContextMatchResult";
import { MediaUpload } from "@/components/MediaUpload";
import { Navbar } from "@/components/Navbar";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [inputText, setInputText] = useState("");
  const [inputUrl, setInputUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [uploadedMediaUrls, setUploadedMediaUrls] = useState<string[]>([]);

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleAnalyze = async (type: 'text' | 'url') => {
    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('analyze-news', {
        body: {
          text: type === 'text' ? inputText : undefined,
          url: type === 'url' ? inputUrl : undefined,
        },
      });

      if (error) throw error;

      setResult(data);
      toast.success("Analysis complete!");

      // Clear inputs
      setInputText("");
      setInputUrl("");
    } catch (error: any) {
      console.error('Analysis error:', error);
      toast.error(error.message || "Failed to analyze content");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleMediaAnalyze = async () => {
    if (!uploadedMediaUrls.length) return;
    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('analyze-media', {
        body: {
          imageUrl: uploadedMediaUrls[0],
          context: inputText.trim() || undefined,
        },
      });

      if (error) throw error;

      setResult(data);
      toast.success("Image analysis complete!");
      setInputText("");
    } catch (error: any) {
      console.error('Media analysis error:', error);
      toast.error(error.message || "Failed to analyze image");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleContextMatch = async () => {
    if (!uploadedMediaUrls.length || !inputText.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("context-match", {
        body: {
          imageUrl: uploadedMediaUrls[0],
          story: inputText.trim(),
        },
      });

      if (error) throw error;

      setResult(data);
      toast.success("Image and story comparison saved to history");
    } catch (error: any) {
      console.error("Context comparison error:", error);
      toast.error(error.message || "Failed to compare image and story");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar variant="authenticated" />

      {/* Main Content */}
      <main className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-gradient-to-b from-primary/[0.07] via-background to-background">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden="true" />
        <div className="container relative z-10 mx-auto px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-4xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
            <header className="mb-8 border-b border-border/50 pb-7 sm:mb-10 sm:pb-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AUTHENX · NEWS ANALYSIS</span>
              </div>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                Analyze <span className="bg-gradient-hero bg-clip-text text-transparent">News</span>
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Check an article, link, or image for credibility with a clear, evidence-aware result.
              </p>
            </header>

            <Card className="glass-card overflow-hidden border-t-2 border-t-primary/70 shadow-xl shadow-background/30 transition-colors duration-300 hover:border-primary/25 motion-reduce:transition-none">
              <CardHeader className="px-5 pb-4 pt-5 sm:px-7 sm:pt-7">
                <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
                    <ScanSearch className="h-5 w-5" aria-hidden="true" />
                  </span>
                  Submit Content
                </CardTitle>
                <CardDescription className="pl-0 sm:pl-[3.25rem]">
                  Choose text input, URL analysis, or upload media
                </CardDescription>
              </CardHeader>
              <CardContent className="px-5 pb-5 sm:px-7 sm:pb-7">
                <Tabs defaultValue="text">
                  <TabsList className="grid h-auto w-full grid-cols-3 gap-1 border border-border/60 bg-muted/40 p-1.5">
                    <TabsTrigger value="text" className="min-w-0 px-1.5 py-2.5 text-xs sm:px-3 sm:text-sm">
                      <FileText className="mr-1.5 h-4 w-4 shrink-0 sm:mr-2" aria-hidden="true" />
                      Text Input
                    </TabsTrigger>
                    <TabsTrigger value="url" className="min-w-0 px-1.5 py-2.5 text-xs sm:px-3 sm:text-sm">
                      <Link2 className="mr-1.5 h-4 w-4 shrink-0 sm:mr-2" aria-hidden="true" />
                      URL
                    </TabsTrigger>
                    <TabsTrigger value="media" className="min-w-0 px-1.5 py-2.5 text-xs sm:px-3 sm:text-sm">
                      <Image className="mr-1.5 h-4 w-4 shrink-0 sm:mr-2" aria-hidden="true" />
                      Media
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="text" className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="text-input" className="text-sm text-foreground/90">News Article Text</Label>
                      <Textarea
                        id="text-input"
                        placeholder="Paste news article content here..."
                        rows={10}
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="min-h-[220px] resize-y border-border/60 bg-background/50 px-4 py-3 leading-relaxed placeholder:text-muted-foreground/70 focus-visible:ring-primary/40"
                      />
                    </div>
                    <Button
                      className="h-11 w-full bg-gradient-hero font-semibold shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/20 motion-reduce:transition-none"
                      onClick={() => handleAnalyze('text')}
                      disabled={!inputText.trim() || isAnalyzing}
                    >
                      {isAnalyzing ? "Analyzing..." : "Analyze Text"}
                      {!isAnalyzing && <Sparkles className="ml-2 h-4 w-4" aria-hidden="true" />}
                    </Button>
                  </TabsContent>

                  <TabsContent value="url" className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="url-input" className="text-sm text-foreground/90">News Article URL</Label>
                      <Input
                        id="url-input"
                        type="url"
                        placeholder="https://example.com/news-article"
                        value={inputUrl}
                        onChange={(e) => setInputUrl(e.target.value)}
                        className="h-12 border-border/60 bg-background/50 px-4 focus-visible:ring-primary/40"
                      />
                    </div>
                    <Button
                      className="h-11 w-full bg-gradient-hero font-semibold shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/20 motion-reduce:transition-none"
                      onClick={() => handleAnalyze('url')}
                      disabled={!inputUrl.trim() || isAnalyzing}
                    >
                      {isAnalyzing ? "Analyzing..." : "Analyze URL"}
                      {!isAnalyzing && <Sparkles className="ml-2 h-4 w-4" aria-hidden="true" />}
                    </Button>
                  </TabsContent>
                  <TabsContent value="media" className="mt-6 space-y-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-foreground/90">Upload Images or Videos</Label>
                      <MediaUpload
                        onMediaUploaded={(urls) => setUploadedMediaUrls(urls)}
                      />
                    </div>
                    {uploadedMediaUrls.length > 0 && (
                      <div className="space-y-2">
                        <Label htmlFor="media-context" className="text-sm text-foreground/90">News story or incident details</Label>
                        <Textarea
                          id="media-context"
                          placeholder="Describe the news incident shown or claimed to be shown in this image..."
                          rows={4}
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          className="border-border/60 bg-background/50 px-4 py-3 leading-relaxed focus-visible:ring-primary/40"
                        />
                        <p className="text-xs text-muted-foreground">
                          Required for story matching; optional for the separate image-authenticity check.
                        </p>
                      </div>
                    )}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Button
                        className="h-11 w-full bg-gradient-hero font-semibold shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/20 motion-reduce:transition-none"
                        onClick={handleContextMatch}
                        disabled={uploadedMediaUrls.length === 0 || !inputText.trim() || isAnalyzing}
                      >
                        {isAnalyzing ? "Comparing..." : "Check Image & Story"}
                        {!isAnalyzing && <Link2 className="ml-2 h-4 w-4" aria-hidden="true" />}
                      </Button>
                      <Button
                        variant="outline"
                        className="h-11 w-full border-primary/30 font-semibold transition-colors duration-300 hover:border-primary/60 hover:bg-primary/5 motion-reduce:transition-none"
                        onClick={handleMediaAnalyze}
                        disabled={uploadedMediaUrls.length === 0 || isAnalyzing}
                      >
                        {isAnalyzing ? "Analyzing..." : "Check Image Authenticity"}
                        {!isAnalyzing && <Sparkles className="ml-2 h-4 w-4" aria-hidden="true" />}
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {result && (
              <div className="mt-8">
                {result.kind === 'context_match' ? (
                  <ContextMatchResult result={result} imageUrl={uploadedMediaUrls[0]} />
                ) : result.kind === 'media' ? (
                  <MediaAnalysisResult result={result} imageUrl={uploadedMediaUrls[0]} />
                ) : (
                  <AnalysisResult result={result} />
                )}
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;