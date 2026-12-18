---
id: "dm1-slides-fungsi-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Fungsi"
paper_slug: "dm1-slides-fungsi"
question_number: 6
question_label: "Latihan (slide 13)"
points: null
language: "id"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "md_01/slides/fungsi.pdf (p. 13)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: true
audit_notes:
  - "The function diagrams are embedded raster images (native 531x161 and 373x161 pixels) whose element labels are only a few pixels tall. Renders at the 300 dpi cap and the native images were inspected, and the labels stay below reliable reading resolution, so the diagrams are embedded as monochrome raster fallbacks instead of a redrawn TikZ figure."
  - "The arrow structure is visible, but the mapping of each candidate cannot be confirmed without reading the labels, so no candidate can be classified as injective, surjective, or bijective with certainty."
  - "Difficulty 2 is a placeholder, since the actual difficulty cannot be assessed without reading the diagrams."
---

## Problem

Identifikasi masing-masing fungsi berikut, apakah injektif, surjektif, atau bijektif?

![Function diagrams, first group, from slide 13](/diagrams/dm1-slides-fungsi-q06-fig1-fallback.png)

![Function diagrams, second group, from slide 13](/diagrams/dm1-slides-fungsi-q06-fig2-fallback.png)

[ILLEGIBLE: md_01/slides/fungsi.pdf, page 13 - element labels inside the embedded raster diagrams are below the resolution limit]

## Hint

For each diagram, check two things. A function is injective when no element of the codomain receives two arrows. It is surjective when every element of the codomain receives at least one arrow. It is bijective when both properties are true.

## Solution

The classification of each function follows from three tests on its diagram.

- **Injektif.** Every element of the codomain has at most one preimage (no two arrows end at the same element).
- **Surjektif.** Every element of the codomain has at least one preimage (each element is hit by an arrow).
- **Bijektif.** Both properties are true at once.

The candidates are reproduced in the two embedded figures, but their element labels cannot be read at the source raster resolution. The classification of each printed function cannot be confirmed from this extraction, and the figures are kept for a reader who can interpret the original slide.
