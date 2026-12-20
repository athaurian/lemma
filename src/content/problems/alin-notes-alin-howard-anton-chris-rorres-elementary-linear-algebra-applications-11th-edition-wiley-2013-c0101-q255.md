---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q255"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch2sup"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q255.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 144)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is scanned line art, so the diagram is a monochrome raster crop of the original page (no TikZ source exists)."
---

## Problem

(a) In the accompanying figure, the area of the triangle $ABC$ can be expressed as

$$\text{area } ABC = \text{area } ADEC + \text{area } CEFB - \text{area } ADFB$$

Use this and the fact that the area of a trapezoid equals $\tfrac{1}{2}$ the altitude times the sum of the parallel sides to show that

$$\text{area } ABC = \frac{1}{2}\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$$

![Triangle ABC with vertices A(x1,y1), B(x2,y2), C(x3,y3) and perpendiculars from the vertices meeting the horizontal axis at D, E, F](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q255-fig1-fallback.png)

[Note: In the derivation of this formula, the vertices are labeled such that the triangle is traced counterclockwise proceeding from $(x_1, y_1)$ to $(x_2, y_2)$ to $(x_3, y_3)$. For a clockwise orientation, the determinant above yields the negative of the area.]

(b) Use the result in (a) to find the area of the triangle with vertices $(3, 3)$, $(4, 0)$, $(-2, -1)$.

## Hint

The regions between the triangle and the horizontal axis are trapezoids whose parallel sides are the $y$-coordinates of the vertices.

## Solution

(a) Let $D$, $E$, $F$ be the feet of the perpendiculars from $A$, $C$, $B$ to the horizontal axis. Then $AD = y_1$, $CE = y_3$ and $BF = y_2$ are the parallel sides of the three trapezoids, and their altitudes are $DE = x_3 - x_1$, $EF = x_2 - x_3$ and $DF = x_2 - x_1$. Hence

$$\text{area } ADEC = \tfrac{1}{2}(x_3 - x_1)(y_1 + y_3), \quad \text{area } CEFB = \tfrac{1}{2}(x_2 - x_3)(y_3 + y_2), \quad \text{area } ADFB = \tfrac{1}{2}(x_2 - x_1)(y_1 + y_2).$$

Substituting into the decomposition of the triangle,

$$\text{area } ABC = \tfrac{1}{2}\left[(x_3 - x_1)(y_1 + y_3) + (x_2 - x_3)(y_3 + y_2) - (x_2 - x_1)(y_1 + y_2)\right]$$

$$= \tfrac{1}{2}\left[(x_2y_3 - x_3y_2) + (x_3y_1 - x_1y_3) + (x_1y_2 - x_2y_1)\right].$$

Expanding the determinant along its first row,

$$\frac{1}{2}\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = \frac{1}{2}\left[x_1(y_2 - y_3) - y_1(x_2 - x_3) + (x_2y_3 - x_3y_2)\right]$$

$$= \frac{1}{2}\left[(x_2y_3 - x_3y_2) + (x_3y_1 - x_1y_3) + (x_1y_2 - x_2y_1)\right],$$

which is the same expression.

(b) For $(x_1, y_1) = (3, 3)$, $(x_2, y_2) = (4, 0)$ and $(x_3, y_3) = (-2, -1)$,

$$\begin{vmatrix} 3 & 3 & 1 \\ 4 & 0 & 1 \\ -2 & -1 & 1 \end{vmatrix} = 3\left(0 \cdot 1 - 1 \cdot (-1)\right) - 3\left(4 \cdot 1 - 1 \cdot (-2)\right) + 1\left(4 \cdot (-1) - 0 \cdot (-2)\right)$$

$$= 3(1) - 3(6) + (-4) = -19.$$

The determinant is negative because the vertices are listed clockwise, so the area is the absolute value,

$$\text{area } ABC = \frac{19}{2}.$$
