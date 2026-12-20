---
id: "calc2-slides-06-b-conics-rev-translation-rotation-q09"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 06-b Conics - Rev Translation Rotation"
paper_slug: "calc2-slides-06-b-conics-rev-translation-rotation"
question_number: 9
question_label: "Example 3"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-06-b-conics-rev-translation-rotation-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/4. Irisan Kerucut/06-b-Conics - Rev Translation Rotation.pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, leaving academic_year and term Unknown."
  - "The source slide is an image-only page, so the statement was read from a rendered page."
---

## Problem

Make a translation that will eliminate the first-degree terms of

$$
4x^{2} + 9y^{2} + 8x - 90y + 193 = 0
$$

and use this information to sketch the graph of the given equation.

## Hint

Group the $x$ terms and the $y$ terms, then complete the square in each variable. The constants added to both sides are the squares of half the linear coefficients.

## Solution

Group and complete the square:

$$
4(x^{2} + 2x) + 9(y^{2} - 10y) = -193.
$$

Add $4 \cdot 1$ for the $x$ group and $9 \cdot 25$ for the $y$ group to both sides:

$$
4(x^{2} + 2x + 1) + 9(y^{2} - 10y + 25) = -193 + 4 + 225,
$$

$$
4(x + 1)^{2} + 9(y - 5)^{2} = 36,
$$

$$
\frac{(x + 1)^{2}}{9} + \frac{(y - 5)^{2}}{4} = 1.
$$

The translation $u = x + 1$ and $v = y - 5$ transforms this to

$$
\frac{u^{2}}{9} + \frac{v^{2}}{4} = 1,
$$

the standard form of a horizontal ellipse. In the original coordinates the ellipse is centered at $(-1, 5)$ with semi-axes $a = 3$ horizontally and $b = 2$ vertically. Its vertices are $(-4, 5)$ and $(2, 5)$, its co-vertices are $(-1, 3)$ and $(-1, 7)$, and since $c = \sqrt{9 - 4} = \sqrt{5}$ its foci are $(-1 \pm \sqrt{5}, 5)$. To sketch it, draw the dashed axes $u$ and $v$ through $(-1, 5)$ and the ellipse extending 3 units left and right and 2 units up and down from the center.
