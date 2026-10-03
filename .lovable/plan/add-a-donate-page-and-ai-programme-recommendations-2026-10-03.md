# Add a Donate page and AI programme recommendations

## What will change
- Add a dedicated `/donate` page and include Donate in the shared navigation and footer.
- Present the supplied donation message, benefits, and Flutterwave Donate button.
- Show every supplied bank and wallet detail with its own accessible copy control.
- Add a visitor prompt that returns grounded programme recommendations and practical next steps.
- Keep the page consistent with Signal Connect Africa’s existing visual style and usable on mobile.

## Technical details
- Use a TanStack file route with unique page metadata.
- Use the Lovable AI Gateway from a server-only module via a TanStack server function; keep the API key and prompt on the server and do not retain visitor prompts.
- Stream the model response server-side, then return the recommendation to the page.
