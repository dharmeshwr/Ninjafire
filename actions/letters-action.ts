"use server";

import { redis } from "@/db";

export type Letter = { name: string; text: string };

// New letters wait in "letters:pending". To print one, move it to "letters":
// LMOVE letters:pending letters LEFT LEFT
export const getLetters = async (): Promise<Letter[]> => {
  try {
    return await redis.lrange<Letter>("letters", 0, 4);
  } catch (error) {
    console.error("Something went wrong: ", error);
    return [];
  }
};

export const sendLetter = async (name: string, text: string) => {
  const letter = {
    name: String(name).trim().slice(0, 40),
    text: String(text).trim().slice(0, 300),
  };
  if (!letter.name || !letter.text) return { success: false };

  try {
    await redis.rpush("letters:pending", letter);
    // Anyone can write in, so keep only the last 200
    await redis.ltrim("letters:pending", -200, -1);
    return { success: true };
  } catch (error) {
    console.error("Something went wrong: ", error);
    return { success: false };
  }
};
