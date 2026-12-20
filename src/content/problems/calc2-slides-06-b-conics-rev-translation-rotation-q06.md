---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 6
question_label: "Example 4"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Determine the foci of

$$
-\frac{x^{2}}{4} + \frac{y^{2}}{9} = 1
$$

and sketch its graph.

## Hint

The plus sign is associated with the $y^{2}$ term, making this a vertical hyperbola. Rewrite it as $\frac{y^{2}}{a^{2}} - \frac{x^{2}}{b^{2}} = 1$ first.

## Solution

Rewrite with the positive term first:

$$
\frac{y^{2}}{9} - \frac{x^{2}}{4} = 1.
$$

This is a vertical hyperbola with $a = 3$ (under $y^{2}$) and $b = 2$ (under $x^{2}$). Then

$$
c = \sqrt{a^{2} + b^{2}} = \sqrt{9 + 4} = \sqrt{13} \approx 3.61.
$$

The foci lie on the vertical axis: $(0, \pm \sqrt{13})$.

For the sketch, draw the fundamental rectangle extending from $x = -2$ to $x = 2$ and from $y = -3$ to $y = 3$, draw the asymptotes $y = \pm\frac{3}{2}x$ along its diagonals, then draw the two branches opening upward and downward through $(0, \pm 3)$.
