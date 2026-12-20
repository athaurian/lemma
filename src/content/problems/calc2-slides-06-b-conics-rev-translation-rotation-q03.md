---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 3
question_label: "Example 1"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 13)"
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
\frac{x^{2}}{36} + \frac{y^{2}}{4} = 1
$$

and determine its foci and eccentricity.

## Hint

Since the larger denominator is under $x^{2}$, the major axis is horizontal. Read $a$ and $b$, then use $c = \sqrt{a^{2} - b^{2}}$ and $e = \frac{c}{a}$.

## Solution

The equation has the form $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$ with $a = 6$ and $b = 2$. Since $36 > 4$, the major axis is horizontal.

$$
c = \sqrt{a^{2} - b^{2}} = \sqrt{36 - 4} = \sqrt{32} = 4\sqrt{2} \approx 5.66.
$$

- Foci: $(\pm c, 0) = (\pm 4\sqrt{2}, 0)$.
- Eccentricity: $e = \frac{c}{a} = \frac{4\sqrt{2}}{6} = \frac{2\sqrt{2}}{3} \approx 0.94$.

For the sketch, draw an ellipse centered at the origin with vertices $(\pm 6, 0)$ on the major axis and co-vertices $(0, \pm 2)$ on the minor axis, elongated horizontally, with the foci at approximately $(\pm 5.66, 0)$ inside the ellipse.
