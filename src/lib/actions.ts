"use server";

import {
  generateProductDescription,
  type GenerateProductDescriptionInput,
  type GenerateProductDescriptionOutput,
} from '@/ai/flows/generate-product-description';

export async function generateDescriptionAction(
  input: GenerateProductDescriptionInput
): Promise<GenerateProductDescriptionOutput> {
  try {
    const output = await generateProductDescription(input);
    return output;
  } catch (error) {
    console.error("Error generating product description:", error);
    // In a real app, you might want to return a more structured error
    return { description: '' };
  }
}
