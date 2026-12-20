---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 1.9 (Applications of Linear Systems)"
paper_slug: "alin-anton-11e-es19"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 109)"
rubric_files: []
has_diagram: true
diagram_fallback: true
---
## Problem

The accompanying figure shows the graph of a cubic polynomial. Find the polynomial.

![Graph of a cubic on a grid, passing through (0,0), (2,5), (4,8) and (6,3)](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q16-fig1-fallback.png)

## Hint

Read the intercept and the coordinates of the peak from the grid, then fit $p(x) = ax^3 + bx^2 + cx$.

## Solution

The graph passes through the origin, so $p(x) = ax^3 + bx^2 + cx$ has no constant term. The grid shows the curve through $(2, 5)$ and $(6, 3)$, with a maximum at $(4, 8)$.

The conditions $p(4) = 8$ and $p'(4) = 0$ together with $p(2) = 5$ give

$$\begin{aligned} 64a + 16b + 4c &= 8 \\ 48a + 8b + c &= 0 \\ 8a + 4b + 2c &= 5 \end{aligned}$$

Eliminating $c = -48a - 8b$ from the first two equations gives $-128a - 16b = 8$, and the third equation gives $-88a - 12b = 5$. Solving,

$$a = -\frac{1}{8}, \qquad b = \frac{1}{2}, \qquad c = 2.$$

Therefore

$$p(x) = -\frac{1}{8}x^3 + \frac{1}{2}x^2 + 2x.$$

As a check, $p(6) = -27 + 18 + 12 = 3$, which agrees with the graph.
