import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { recommendDonationNextSteps } from "@/lib/donation-recommendations.server";

const requestSchema = z.object({ needs: z.string().trim().min(8).max(1200) });

export const Route = createFileRoute("/api/recommendations")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let input: unknown;
        try {
          input = await request.json();
        } catch {
          return Response.json({ text: null, error: "Please describe what you’re looking for." }, { status: 400 });
        }
        const parsed = requestSchema.safeParse(input);
        if (!parsed.success) {
          return Response.json({ text: null, error: "Please add at least a few words, up to 1,200 characters." }, { status: 400 });
        }
        const result = await recommendDonationNextSteps(request, parsed.data.needs);
        return Response.json({ text: result.text, error: result.error }, {
          status: result.status,
          headers: { "Cache-Control": "no-store" },
        });
      },
    },
  },
});