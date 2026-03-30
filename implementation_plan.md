# UI Redesign Based on Screenshots

I have reviewed the screenshots you provided. The current implementation differs from the exact layout in the screenshots. I will restructure the HTML and CSS to match the screenshots perfectly.

## User Review Required

> [!IMPORTANT]
> Since I cannot directly "crop" or "cut out" the video thumbnails from your attached screenshots, I will re-create the visual structure of the video thumbnails using a combination of CSS (for the title and the red YouTube play button) and AI-generated 3D character illustrations that match the style of the characters in your screenshots. If you eventually have the exact image files for those thumbnails, you can simply swap the file paths in the HTML later.

## Proposed Changes

### Styling & Layout (styles.css & index.html)
1. **Header**: 
   - Ensure the logo matches the circular "BNC" badge look (I'll use a CSS circle).
   - Re-align navigation and Login button.

2. **Hero Section**: 
   - Remove the gradient. Make it a solid dark blue (`#1E3A8A`) block with large rounded corners.
   - Add the text "COUNTRY SERVICES" above "India Services".
   - Move the **Search Box** and **Filter Buttons** OUT of the blue hero block. They will exist in a white row below the hero section.
   - Style the Search input to have a dark blue "Search" button inside it.
   - Style the Filter buttons as outlined pills containing text.

3. **Service Cards (Grid)**: 
   - Replace the circular FontAwesome icon with a **Video Thumbnail Header**.
   - The thumbnail will have rounded top corners, a dark background, a title (e.g., "BECOME A STRATEGIC ADVISOR"), a 3D avatar, and a red YouTube play button in the center.
   - Update the list items (`<ul>`) to use small blue dots (`·`) instead of checkmarks.
   - Change the "View More" text link into a solid blue pill button (`View more →`) positioned at the bottom right of the card.
   - For placeholder cards (IFRS, Transfer Pricing), the video header will display a gray background with "Video coming soon" text in the center.

### Image Generation
I will generate a couple of 3D, Pixar-style avatar illustrations (similar to the businessmen/businesswomen in your screenshots) to use as the background images for the active service cards, ensuring it closely resembles the provided references.

## Open Questions

> [!QUESTION]
> Is it okay to use AI-generated placeholders mimicking the 3D avatars for the cards until you have the final individual video thumbnail image files exported? 

## Verification Plan
1. Render the updated `styles.css` and `index.html`.
2. Execute a local browser view via `Start-Process` to ensure the layout mathematically aligns with the screenshots.
