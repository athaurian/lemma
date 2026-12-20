---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 4
question_label: "Example 2"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 14)"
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
\frac{x^{2}}{16} + \frac{y^{2}}{25} = 1
$$

and determine its foci and eccentricity.

## Hint

The larger denominator is under $y^{2}$, which makes the major axis vertical. Use $c = \sqrt{a^{2} - b^{2}}$ with $a$ the larger denominator's square root.

## Solution

The larger square is under $y^{2}$, which tells us that the major axis is vertical. Noting that $a = 5$ and $b = 4$:

$$
c = \sqrt{a^{2} - b^{2}} = \sqrt{25 - 16} = \sqrt{9} = 3.
$$

- Foci: $(0, \pm c) = (0, \pm 3)$.
- Eccentricity: $e = \frac{c}{a} = \frac{3}{5} = 0.6$.

For the sketch, draw an ellipse centered at the origin with vertices $(0, \pm 5)$ on the vertical major axis and co-vertices $(\pm 4, 0)$ on the minor axis, taller than it is wide, with the foci at $(0, \pm 3)$ inside.
