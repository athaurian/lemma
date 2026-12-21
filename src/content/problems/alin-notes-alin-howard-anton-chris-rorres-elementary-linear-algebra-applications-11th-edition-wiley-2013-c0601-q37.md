---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The beam layout is given only in Figure 10.11.11. Assumed: 45-degree diagonal beams with perpendicular center-line spacing equal to one pixel width, centered on the 3x3 grid, which reproduces the pixel groupings of the center-of-pixel equations printed in Example 2."
---

## Problem

Construct the 12 beam equations in Example 2 using the center line method. Assume that the distance between the center lines of adjacent beams is equal to the width of a single pixel.

## Hint

In the center line method
$$a_{ij} = \frac{\text{length of the center line of the $i$th beam in the $j$th pixel}}{\text{width of the $j$th pixel}},$$
so with unit pixels the coefficient is just the length of the center-line segment inside the pixel. For the diagonal beams, a 45-degree segment of horizontal extent $w$ has length $\sqrt{2}\,w$.

## Solution

Number the pixels $1,\ldots,9$ row by row as in Figure 10.11.11 and take unit pixels. Horizontal and vertical center lines cross each pixel of their row or column fully, so their coefficients are $1$. The diagonal center lines are $y - x = -\sqrt{2}, 0, \sqrt{2}$ and $y + x = 3 - \sqrt{2}, 3, 3 + \sqrt{2}$, spaced one pixel apart, which reproduces the pixel groupings of Example 2. A 45-degree center line of horizontal extent $w$ inside a pixel has length $\sqrt{2}w$, which gives the entries $2 - \sqrt{2} \approx .586$ (extent $1 - \sqrt{2}/2$), $2\sqrt{2} - 2 \approx .828$ (extent $\sqrt{2} - 1$), and $\sqrt{2}$ (extent $1$).

The 12 beam equations, with the measured densities of Example 2 on the right, are:

Row beams:
$$x_7 + x_8 + x_9 = 13.00, \qquad x_4 + x_5 + x_6 = 15.00, \qquad x_1 + x_2 + x_3 = 8.00.$$
Column beams:
$$x_1 + x_4 + x_7 = 6.00, \qquad x_2 + x_5 + x_8 = 12.00, \qquad x_3 + x_6 + x_9 = 18.00.$$
Diagonal beams of slope $+1$:
$$.586x_1 + .828x_2 + .828x_4 = 3.81, \qquad \sqrt{2}(x_3 + x_5 + x_7) = 14.31, \qquad .828x_6 + .828x_8 + .586x_9 = 14.79.$$
Diagonal beams of slope $-1$:
$$.828x_4 + .586x_7 + .828x_8 = 7.04, \qquad \sqrt{2}(x_1 + x_5 + x_9) = 16.13, \qquad .828x_2 + .586x_3 + .828x_6 = 10.51.$$
The diagonal right-hand sides are the densities of the beams whose center-of-pixel equations are printed in Example 2. The verification script recomputes the segment lengths from the geometry.
