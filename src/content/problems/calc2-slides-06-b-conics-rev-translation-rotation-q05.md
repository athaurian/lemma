---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 5
question_label: "Example 3"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Sketch the graph of

$$
\frac{x^{2}}{9} - \frac{y^{2}}{16} = 1
$$

showing the asymptotes. What are the equations of the asymptotes? What are the foci?

## Hint

This hyperbola opens left and right, which puts $a^{2} = 9$ under $x^{2}$. The fundamental rectangle has half-width $a$ and half-height $b$, its diagonals are the asymptotes, and $c^{2} = a^{2} + b^{2}$.

## Solution

From $\frac{x^{2}}{9} - \frac{y^{2}}{16} = 1$ we read $a = 3$ and $b = 4$. The fundamental rectangle has horizontal leg $3$ and vertical leg $4$, and its diagonals give the asymptotes:

$$
y = \frac{b}{a}x = \frac{4}{3}x \qquad \text{and} \qquad y = -\frac{b}{a}x = -\frac{4}{3}x.
$$

For the foci,

$$
c = \sqrt{a^{2} + b^{2}} = \sqrt{9 + 16} = \sqrt{25} = 5,
$$

so the foci are at $(\pm 5, 0)$.

For the sketch, draw the rectangle extending from $x = -3$ to $x = 3$ and from $y = -4$ to $y = 4$, draw its diagonals as dashed asymptote lines, then draw the two branches opening left and right through the vertices $(\pm 3, 0)$, approaching the asymptotes.
