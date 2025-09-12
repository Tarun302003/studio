"use server";

import { suggestProjectDetails, SuggestProjectDetailsInput } from "@/ai/flows/suggest-project-details";

export async function suggestProjectDetailsAction(input: SuggestProjectDetailsInput) {
    try {
        const result = await suggestProjectDetails(input);
        return result;
    } catch(error) {
        console.error("Error in suggestProjectDetailsAction:", error);
        // It's better to throw the error or return a structured error response
        // so the client can handle it gracefully.
        throw new Error("Failed to get suggestions from AI.");
    }
}
