import { createServerFn, getRequest } from "@tanstack/react-start";
import { z } from "zod";

import { recommendDonationNextSteps } from "./donation-recommendations.server";

export const getDonationRecommendation = createServerFn({ method: "POST" })
  .inputValidator((input: { needs: string }) => z.object({ needs: z.string().trim().min(8).max(1200) }).parse(input))
  .handler(async ({ data }) => recommendDonationNextSteps(getRequest(), data.needs));