---
id: "dm1-slides-fungsi-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 5
question_label: "Pertanyaan (slide 11)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/slides/fungsi.pdf (p. 11)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: true
audit_notes:
  - "The candidate function diagrams are embedded raster images (native 195x151 and 274x198 pixels) whose element labels are only a few pixels tall. Renders at the 300 dpi cap and the native images were inspected, and the labels stay below reliable reading resolution, so the diagrams are embedded as monochrome raster fallbacks instead of a redrawn TikZ figure."
  - "The arrow structure is visible, but the mapping of each candidate cannot be confirmed without reading the labels, so no candidate can be classified as surjective or not with certainty."
  - "Difficulty 2 is a placeholder, since the actual difficulty cannot be assessed without reading the diagrams."
---

## Problem

Manakah yang merupakan fungsi surjektif?

![Candidate function diagrams, first group, from slide 11](/diagrams/dm1-slides-fungsi-q05-fig1-fallback.png)

![Candidate function diagrams, second group, from slide 11](/diagrams/dm1-slides-fungsi-q05-fig2-fallback.png)

[ILLEGIBLE: md_01/slides/fungsi.pdf, page 11 - element labels inside the embedded raster diagrams are below the resolution limit]

## Hint

A function $f \colon A \to B$ is surjective when every element $b \in B$ has at least one preimage, that is, when the range equals the codomain. Compare the set of arrow endpoints with the whole set $B$ for each candidate.

## Solution

To decide surjectivity, compare the range with the codomain. For a function $f \colon A \to B$, check whether every element of $B$ is the endpoint of at least one arrow. If an element of $B$ has no incoming arrow, the function is not surjective.

The candidates are reproduced in the two embedded figures, but their element labels cannot be read at the source raster resolution. Which of the candidates are surjective cannot be determined from this extraction, and the figures are kept for a reader who can interpret the original slide.
