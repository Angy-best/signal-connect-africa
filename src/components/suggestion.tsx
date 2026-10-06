import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

const suggestionsEmail = "signalconnectafricaofficial@gmail.com";

export function SuggestionSection() {
  const [suggestion, setSuggestion] = useState("");

  const submitSuggestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent("Suggestion for Signal Connect Africa");
    const body = encodeURIComponent(suggestion.trim());
    window.location.href = `mailto:${suggestionsEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="suggestion-section section-pad" aria-labelledby="suggestion-heading">
      <div className="suggestion-layout">
        <div className="suggestion-copy">
          <p className="donate-kicker">Suggestion box</p>
          <h2 id="suggestion-heading">Help us shape what comes next.</h2>
          <p>Share your opinions, ideas, or suggestions about Signal Connect Africa. We value every thoughtful contribution.</p>
        </div>
        <form className="suggestion-form" onSubmit={submitSuggestion}>
          <label htmlFor="visitor-suggestion">Your suggestion</label>
          <textarea id="visitor-suggestion" value={suggestion} onChange={(event) => setSuggestion(event.target.value)} minLength={8} maxLength={1200} required rows={5} placeholder="Share an idea, opinion, or suggestion with us…" />
          <div className="suggestion-form-footer">
            <span>Your email app will open so you can review and send your message.</span>
            <Button type="submit" disabled={suggestion.trim().length < 8}>
              Send suggestion <Send aria-hidden="true" />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
