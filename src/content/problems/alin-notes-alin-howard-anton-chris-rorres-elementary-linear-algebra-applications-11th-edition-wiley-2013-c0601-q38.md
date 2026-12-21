---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.11 (Computed Tomography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1011"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 637 / book p. 623)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The beam layout is given only in Figure 10.11.11. Assumed: 45-degree diagonal beams of width one pixel with perpendicular center-line spacing equal to one pixel width, centered on the 3x3 grid, which reproduces the pixel groupings of the center-of-pixel equations printed in Example 2."
---

## Problem

Construct the 12 beam equations in Example 2 using the area method. Assume that the width of each beam is equal to the width of a single pixel and that the distance between the center lines of adjacent beams is also equal to the width of a single pixel.

## Hint

In the area method
$$a_{ij} = \frac{\text{area of the $i$th beam that lies in the $j$th pixel}}{\text{area of the $j$th pixel}},$$
so with unit pixels and unit beam width the coefficient is the area of the strip inside the pixel. For a 45-degree strip of width $1$ the strip is $|y - (x + c)| \le \sqrt{2}/2$ (up to the sign of the slope).

## Solution

Number the pixels $1,\ldots,9$ row by row and take unit pixels, so the area method coefficient is the area of intersection of the unit-width beam with the pixel. Horizontal and vertical beams fill whole pixels, so their coefficients stay $1$. For the diagonal strips we integrate the vertical thickness of the strip over each pixel. For a strip of width $1$ around $y = x + c$ and a pixel $[x_0, x_0+1] \times [y_0, y_0+1]$,
$$a = \int_{x_0}^{x_0+1} \max\left(0, \min\left(y_0+1, x + c + \frac{\sqrt{2}}{2}\right) - \max\left(y_0, x + c - \frac{\sqrt{2}}{2}\right)\right) dx.$$
As a check, the total area for the middle diagonal strip equals $3\sqrt{2}$, the length of the diagonal of the square.

The 12 beam equations, with the measured densities of Example 2 on the right, are:

Row beams:
$$x_7 + x_8 + x_9 = 13.00, \qquad x_4 + x_5 + x_6 = 15.00, \qquad x_1 + x_2 + x_3 = 8.00.$$
Column beams:
$$x_1 + x_4 + x_7 = 6.00, \qquad x_2 + x_5 + x_8 = 12.00, \qquad x_3 + x_6 + x_9 = 18.00.$$
Diagonal beams of slope $+1$:
$$.614x_1 + .750x_2 + .0429x_3 + .750x_4 + .0429x_5 + .0429x_7 = 3.81,$$
$$.250x_2 + .9142x_3 + .250x_4 + .9142x_5 + .250x_6 + .9142x_7 + .250x_8 = 14.31,$$
$$.0429x_3 + .0429x_5 + .750x_6 + .0429x_7 + .750x_8 + .614x_9 = 14.79.$$
Diagonal beams of slope $-1$:
$$.0429x_1 + .750x_4 + .0429x_5 + .614x_7 + .750x_8 + .0429x_9 = 7.04,$$
$$.9142x_1 + .250x_2 + .250x_4 + .9142x_5 + .250x_6 + .250x_8 + .9142x_9 = 16.13,$$
$$.0429x_1 + .750x_2 + .614x_3 + .0429x_5 + .750x_6 + .0429x_9 = 10.51.$$
The coefficients take only four values: $\sqrt{2} - 1/2 \approx .9142$, $3/4$, $9\sqrt{2}/2 - 23/4 \approx .6144$, and the corner value $3/4 - \sqrt{2}/2 \approx .0429$. The verification script recomputes every area exactly from the strip geometry.
