import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function getAIHint(
  problemDescription: string,
  userCode: string,
  userMessage: string
): Promise<string> {
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system:
      "You are a helpful coding tutor. Guide the student toward the solution without giving it away directly. Provide hints, explain concepts, and help them debug their code.",
    messages: [
      {
        role: "user",
        content: `Problem:\n${problemDescription}\n\nMy current code:\n\`\`\`\n${userCode}\n\`\`\`\n\n${userMessage}`,
      },
    ],
  });

  const block = response.content[0];
  if (block.type === "text") {
    return block.text;
  }
  return "Sorry, I could not generate a response.";
}
