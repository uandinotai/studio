"use server";

import { getHumorousJoke, type HumorousJokeInput } from "@/ai/flows/gemini-mascot-interaction";
import { generateIcebreaker, type GenerateIcebreakerInput } from "@/ai/flows/generate-icebreaker";
import { z } from "zod";

const jokeSchema = z.object({
  topic: z.string().min(2, { message: "Topic must be at least 2 characters." }),
});

export async function getJokeAction(values: z.infer<typeof jokeSchema>) {
  const validatedFields = jokeSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid input." };
  }
  
  const input: HumorousJokeInput = { topic: validatedFields.data.topic };
  
  try {
    const result = await getHumorousJoke(input);
    return { joke: result.joke };
  } catch (error) {
    console.error(error);
    return { error: "Failed to generate a joke. Please try again." };
  }
}

const icebreakerSchema = z.object({
  userProfile: z.string(),
  matchProfile: z.string(),
  shouldNudge: z.boolean(),
});

export async function getIcebreakerAction(values: z.infer<typeof icebreakerSchema>) {
    const validatedFields = icebreakerSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: "Invalid input." };
    }

    const input: GenerateIcebreakerInput = validatedFields.data;

    try {
        const result = await generateIcebreaker(input);
        return { icebreaker: result.icebreaker };
    } catch (error) {
        console.error(error);
        return { error: "Failed to generate an icebreaker. Please try again." };
    }
}

const postSchema = z.object({
    content: z.string().min(1).max(280),
});

export async function createPostAction(values: z.infer<typeof postSchema>) {
    const validatedFields = postSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: "Invalid input." };
    }

    // In a real app, you would save this to a database
    console.log("New post created:", validatedFields.data.content);
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: "Post created!" };
}
