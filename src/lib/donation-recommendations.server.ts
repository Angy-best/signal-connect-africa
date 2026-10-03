import { createResponsesCall } from "./ai/responses.ts";

const model = "openai/gpt-6-astra";
const baseURL = "https://ai.gateway.lovable.dev/v1";

const programmeContext = `Signal Connect Africa offerings:
- Education and Training: practical learning programmes and skills development for people in underserved communities.
- Learning Support: financial assistance, scholarships, and educational materials that help learners access and continue education.
- Community Outreach: direct support for underserved communities, shaped around the needs people share.
- EMCON2026: an education-support initiative bringing scholarships and essential learning materials to underserved communities; its goal is to reach 2,500 learners across 5 countries.
- Signal Desk: a digital workspace for professionals to manage projects, tasks, collaboration, and virtual meetings.
- Ways to get involved: donate, volunteer skills, partner as an organisation, or ask about a programme.`;

export async function recommendDonationNextSteps(request: Request, visitorNeeds: string) {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) {
    return { text: null, error: "Recommendations are temporarily unavailable because AI access is not configured." };
  }

  try {
    const call = createResponsesCall(
      request,
      { baseURL, apiKey, model },
      [
        {
          role: "system",
          content: `You help visitors find the right Signal Connect Africa programme. Use only the supplied programme facts; do not invent eligibility, prices, locations, contact details, or promises. If the request is outside these offerings, say so briefly and suggest contacting signalconnectafricaofficial@gmail.com. Recommend the best fit, explain why in one sentence, then give two practical next steps. Be warm, concise, and clear. Do not ask for sensitive personal information.\n\n${programmeContext}`,
        },
        { role: "user", content: visitorNeeds },
      ],
    );
    const text = (await call.result.text).trim();
    if (!text) {
      return { text: null, error: "No recommendation came back. Please try again with a little more detail." };
    }
    return { text, error: null };
  } catch (error) {
    console.error("Signal Connect Africa recommendation request failed", error);
    const message = error instanceof Error ? error.message : "";
    const statusMatch = message.match(/\b(401|402|403|404|429|5\d\d)\b/);
    if (statusMatch?.[1] === "401") {
      return { text: null, error: "AI recommendations are unavailable because access is not configured correctly." };
    }
    if (statusMatch?.[1] === "402" || statusMatch?.[1] === "403") {
      return { text: null, error: message.slice(0, 500) || "AI recommendations are temporarily paused. Please try again later." };
    }
    if (statusMatch?.[1] === "429") {
      return { text: null, error: "Recommendations are busy right now. Please try again in a little while." };
    }
    return { text: null, error: "Recommendations could not be generated right now. Please try again later or contact signalconnectafricaofficial@gmail.com." };
  }
}