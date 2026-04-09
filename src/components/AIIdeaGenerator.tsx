import { useState } from "react";
import { GoogleGenAI, Type } from "@google/genai";
import { Sparkles, Loader2, ArrowRight, Lightbulb, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { products } from "@/data/products";
import { useNavigate } from "react-router-dom";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface AIResponse {
  ideas: {
    title: string;
    description: string;
    reasoning: string;
    suggestedProductId: string;
    suggestedColor: string;
    suggestedMaterial: string;
  }[];
}

export default function AIIdeaGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AIResponse | null>(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const generateIdeas = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const productList = products.map(p => ({ id: p.id, name: p.name, category: p.categoryLabel, description: p.description }));
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a creative consultant for a 3D printing shop called "Artisan Studio". 
        The user wants ideas for a custom 3D printed object.
        User prompt: "${prompt}"
        
        Available products in our shop:
        ${JSON.stringify(productList, null, 2)}
        
        Suggest 3 creative ideas that the user can order from our shop based on their prompt.
        For each idea, pick the most relevant existing product from the list above.
        Also suggest a color (hex code) and material (matte, silk, or neon).`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              ideas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    reasoning: { type: Type.STRING },
                    suggestedProductId: { type: Type.STRING },
                    suggestedColor: { type: Type.STRING },
                    suggestedMaterial: { type: Type.STRING },
                  },
                  required: ["title", "description", "reasoning", "suggestedProductId", "suggestedColor", "suggestedMaterial"],
                },
              },
            },
            required: ["ideas"],
          },
        },
      });

      const data = JSON.parse(response.text || "{}") as AIResponse;
      setResults(data);
    } catch (error) {
      console.error("Error generating ideas:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 rounded-full border-accent/30 hover:bg-accent/10 transition-all duration-300">
          <Sparkles className="h-4 w-4 text-accent" />
          AI Idea Generator
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] glass-strong border-accent/20 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-accent" />
            What should we print for you?
          </DialogTitle>
          <DialogDescription>
            Describe your space, a gift recipient, or a vibe, and our AI will suggest the perfect 3D printed objects.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="flex gap-2">
            <Input
              placeholder="e.g. A gift for a car enthusiast who loves minimalist design..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generateIdeas()}
              className="bg-muted/50 border-border/50 rounded-xl"
            />
            <Button onClick={generateIdeas} disabled={loading || !prompt.trim()} className="bg-accent text-accent-foreground rounded-xl px-6">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Generate"}
            </Button>
          </div>

          {results && (
            <div className="grid gap-4 mt-4">
              {results.ideas.map((idea, index) => (
                <Card key={index} className="bg-muted/30 border-border/40 hover:border-accent/30 transition-all duration-300 overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg font-display">{idea.title}</CardTitle>
                      <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                        {idea.suggestedMaterial}
                      </Badge>
                    </div>
                    <CardDescription className="text-xs italic">{idea.reasoning}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <p className="text-sm text-muted-foreground">{idea.description}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full border border-border/50" 
                        style={{ backgroundColor: idea.suggestedColor }}
                      />
                      <span className="text-xs font-mono opacity-60">Color: {idea.suggestedColor}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20 pt-4">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full justify-between hover:bg-accent hover:text-accent-foreground group"
                      onClick={() => {
                        setOpen(false);
                        navigate(`/configure/${idea.suggestedProductId}`);
                      }}
                    >
                      Configure this model
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
