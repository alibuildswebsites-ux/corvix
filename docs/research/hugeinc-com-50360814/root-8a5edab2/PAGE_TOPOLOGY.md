# Huge homepage topology (scope: Our work)

1. Global header/navigation — sticky overlay, remains visible during page scroll.
2. Hero / introduction content.
3. Interstitial client / brand content.
4. **Our work** — full-viewport-height pinned section. Heading sits above an overflow-hidden horizontal viewport. Five full-width panels form one horizontal track.
5. “Never one and done” and subsequent content.

The work section is a single scroll-linked scene, not a click-controlled carousel. The entire section remains pinned while the track translates horizontally from its first panel to its last. The pin spacer adds the exact horizontal travel distance to document flow; after the final panel, normal vertical scrolling resumes.
