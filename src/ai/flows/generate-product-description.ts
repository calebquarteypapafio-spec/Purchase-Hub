'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating product descriptions.
 *
 * - generateProductDescription - A function that generates a product description based on input details.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  category: z.string().describe('The category of the product (e.g., Electronics, Clothing, Home Goods).'),
  keyFeatures: z.string().describe('A comma-separated list of key features and benefits of the product.'),
  targetAudience: z.string().describe('The target audience for the product (e.g., teenagers, professionals, parents).'),
  additionalDetails: z.string().optional().describe('Any additional details or specifications about the product.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling product description generated based on the input details.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in e-commerce product descriptions.

  Based on the product details provided, generate a compelling and engaging product description that will attract buyers.
  Focus on highlighting the key features and benefits, and tailor the description to the target audience.

  Product Name: {{{productName}}}
  Category: {{{category}}}
  Key Features: {{{keyFeatures}}}
  Target Audience: {{{targetAudience}}}
  Additional Details: {{{additionalDetails}}}

  Write a product description:
`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
