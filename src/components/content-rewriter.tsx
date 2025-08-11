"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Wand2, Loader2, Copy } from "lucide-react";

import { rewritePortfolioContent } from "@/ai/flows/rewrite-portfolio-content";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "./ui/separator";

const formSchema = z.object({
  content: z.string().min(10, "Content must be at least 10 characters long."),
  tone: z.string().optional(),
  style: z.string().optional(),
});

type ContentRewriterProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  originalContent: string;
  onContentRewritten: (newContent: string) => void;
};

export function ContentRewriter({
  open,
  onOpenChange,
  originalContent,
  onContentRewritten,
}: ContentRewriterProps) {
  const [loading, setLoading] = useState(false);
  const [rewrittenContent, setRewrittenContent] = useState("");
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: originalContent,
      tone: "professional",
      style: "concise",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setRewrittenContent("");
    try {
      const result = await rewritePortfolioContent(values);
      setRewrittenContent(result.rewrittenContent);
    } catch (error) {
      console.error("Failed to rewrite content:", error);
      toast({
        title: "Error",
        description: "Failed to rewrite content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  function handleApplyChanges() {
    onContentRewritten(rewrittenContent);
    onOpenChange(false);
  }

  function handleCopyToClipboard() {
    navigator.clipboard.writeText(rewrittenContent);
    toast({
        title: "Copied!",
        description: "The rewritten content has been copied to your clipboard.",
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            AI Content Rewriter
          </DialogTitle>
          <DialogDescription>
            Use AI to rewrite your content. Adjust the tone and style to match your brand.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Original Content</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={6} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="tone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tone</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Professional, Casual, Witty" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="style"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Style</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Concise, Detailed, Persuasive" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Rewrite with AI
            </Button>
          </form>
        </Form>
        {(loading || rewrittenContent) && <Separator className="my-4" />}
        {loading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
             <span className="sr-only">Rewriting content...</span>
          </div>
        )}
        {rewrittenContent && (
          <div className="space-y-4">
            <h3 className="font-semibold">Rewritten Content:</h3>
            <div className="max-h-60 overflow-y-auto rounded-md border bg-secondary/50 p-4 text-sm">
              {rewrittenContent}
            </div>
            <DialogFooter>
                <Button variant="ghost" onClick={handleCopyToClipboard}><Copy className="mr-2 h-4 w-4" /> Copy</Button>
                <Button onClick={handleApplyChanges}>Apply Changes</Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
