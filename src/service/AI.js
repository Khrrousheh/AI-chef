import { HfInference } from "@huggingface/inference";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe from the Levant region they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page.
`;

const hf = new HfInference(process.env.HF_RECIPE_TOKEN);

export async function getRecipeFromHuggingFace(ingredientsList) {
    const ingredientsString = ingredientsList.join(", ");

    try {
        const response = await hf.chatCompletion({
            model: "mistralai/Mistral-7B-Instruct-v0.3",
            inputs: `
                <s>[INST]${SYSTEM_PROMPT}[/INST]
                I have ${ingredientsString}. Please give me a recipe you'd recommend I make!
            `,
            parameters: {
                max_new_tokens: 1024,
                return_full_text: false,
            },
        });
        // The response is usually in response.generated_text or similar
        return response.generated_text || response;
    } catch (err) {
        console.error("Error fetching recipe:", err.message);
        throw new Error("Failed to fetch recipe. Please try again later.");
    }
}
