---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q110.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The graph figure is kept as a monochrome raster crop of the source page."
---

## Problem

The accompanying figure shows the graph of a cubic polynomial. Find the polynomial.

![Graph of a cubic on a grid with horizontal axis 1 to 8 and vertical axis 1 to 10, passing through (0,0), (2,5), (4,8) and (6,3) with a maximum at (4,8)](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0101-q110-fig1-fallback.png)

## Hint

Read four points off the graph and interpolate a cubic through them.

## Solution

The graph passes through the points $(0,0)$, $(2,5)$, $(4,8)$ and $(6,3)$, and it has a maximum at $(4,8)$.

Write $p(x) = ax^3 + bx^2 + cx + d$. Since $p(0) = 0$, we have $d = 0$. The remaining conditions give
$$\begin{aligned} 8a + 4b + 2c &= 5 \\ 64a + 16b + 4c &= 8 \\ 216a + 36b + 6c &= 3 \end{aligned}$$
Dividing by $2$, $4$ and $6$ respectively:
$$\begin{aligned} 4a + 2b + c &= \frac{5}{2} \\ 16a + 4b + c &= 2 \\ 36a + 6b + c &= \frac{1}{2} \end{aligned}$$
Subtracting consecutive equations gives $12a + 2b = -\frac{1}{2}$ and $20a + 2b = -\frac{3}{2}$, so $8a = -1$, $a = -\frac{1}{8}$, then $2b = 1$, $b = \frac{1}{2}$, and $c = 2$. Therefore
$$p(x) = -\frac{1}{8}x^3 + \frac{1}{2}x^2 + 2x = \frac{-x^3 + 4x^2 + 16x}{8}.$$
The derivative $p'(x) = -\frac{3}{8}x^2 + x + 2$ vanishes at $x = 4$, confirming the maximum $(4,8)$ seen in the figure.
