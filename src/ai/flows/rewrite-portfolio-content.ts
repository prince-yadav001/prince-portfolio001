'use server';

/**
 * @fileOverview AI content rewriter for portfolio site.
 *
 * - rewritePortfolioContent - A function that handles the rewriting of portfolio content.
 * - RewritePortfolioContentInput - The input type for the rewritePortfolioContent function.
 * - RewritePortfolioContentOutput - The return type for the rewritePortfolioContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RewritePortfolioContentInputSchema = z.object({
  content: z.string().describe('The content to be rewritten.'),
  tone: z
    .string()
    .optional()
    .describe('The desired tone for the rewritten content.'),
  style:
    z.string().optional().describe('The desired style for the rewritten content.'),
});
export type RewritePortfolioContentInput = z.infer<
  typeof RewritePortfolioContentInputSchema
>;

const RewritePortfolioContentOutputSchema = z.object({
  rewrittenContent: z.string().describe('The rewritten content.'),
});
export type RewritePortfolioContentOutput = z.infer<
  typeof RewritePortfolioContentOutputSchema
>;

export async function rewritePortfolioContent(
  input: RewritePortfolioContentInput
): Promise<RewritePortfolioContentOutput> {
  return rewritePortfolioContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rewritePortfolioContentPrompt',
  input: {schema: RewritePortfolioContentInputSchema},
  output: {schema: RewritePortfolioContentOutputSchema},
  prompt: `Rewrite the following content with the specified tone and style.\n\nContent: {{{content}}}\n\nTone: {{tone}}\n\nStyle: {{style}}\n\nRewritten Content:`,
});

const rewritePortfolioContentFlow = ai.defineFlow(
  {
    name: 'rewritePortfolioContentFlow',
    inputSchema: RewritePortfolioContentInputSchema,
    outputSchema: RewritePortfolioContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
