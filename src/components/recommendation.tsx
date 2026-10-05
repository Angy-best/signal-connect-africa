import { LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

export function RecommendationSection() {
  const [needs, setNeeds] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [recommendationError, setRecommendationError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submitNeeds = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setRecommendation("");
    setRecommendationError("");
    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ needs: needs.trim() }),
      });
      const result = (await response.json()) as { text: string | null; error: string | null };
      if (result.error) {
        setRecommendationError(result.error);
      } else if (result.text) {
        setRecommendation(result.text);
      }
    } catch {
      setRecommendationError("Recommendations could not be generated right now. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="recommendation-section section-pad" aria-labelledby="recommendation-heading">
      <div className="recommendation-layout">
        <div className="recommendation-copy">
          <p className="donate-kicker">Find your next step</p>
          <h2 id="recommendation-heading">Tell us what you’re looking for.</h2>
          <p>Get a recommendation for a Signal Connect Africa programme, support option, or next step that fits your needs.</p>
        </div>
        <form className="recommendation-form" onSubmit={submitNeeds}>
          <label htmlFor="visitor-needs">What would you like help with?</label>
          <textarea id="visitor-needs" value={needs} onChange={(event) => setNeeds(event.target.value)} minLength={8} maxLength={1200} required rows={5} placeholder="For example: I’m looking for digital skills training for young people in my community." />
          <div className="recommendation-form-footer">
            <span>Your message is used to create a recommendation and isn’t saved here.</span>
            <Button type="submit" disabled={isLoading || needs.trim().length < 8}>
              {isLoading ? <><LoaderCircle className="recommendation-spinner" aria-hidden="true" /> Finding a fit…</> : <>Get a recommendation <Send aria-hidden="true" /> </>}
            </Button>
          </div>
          {recommendationError && <p className="recommendation-error" role="alert">{recommendationError}</p>}
          {recommendation && <div className="recommendation-result" aria-live="polite"><h3>Your next step</h3><p>{recommendation}</p></div>}
        </form>
      </div>
    </section>
  );
}
