---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q257"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.2 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q257.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

31. Each triangle in the descending chain (Figure 4) has its vertices at the midpoints of the sides of the next larger one. If the indicated pattern of painting is continued indefinitely, what fraction of the original triangle will be painted? Does the original triangle need to be equilateral for this to be true?

![Descending chain of triangles with alternating levels painted](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q257-fig1.svg)

## Hint

The triangle formed by the midpoints has one quarter of the area of its parent. Sum the painted areas level by level.

## Solution

Let the original triangle have area $K$. Joining the midpoints splits it into four congruent triangles, so the middle triangle $T_2$ has area $\frac{K}{4}$ and the painted region at the first level (the three corner triangles) has area $\frac{3}{4}K$.

The pattern in Figure 4 paints the corner triangles of $T_1$, leaves $T_2$ white, then paints the corner triangles of $T_3$, and so on, so the painted triangles are those of the odd levels. Since $|T_n| = \left(\frac{1}{4}\right)^{n-1}K$, the painted area is

$$\frac{3}{4}K + \frac{3}{4}\cdot\frac{K}{16} + \frac{3}{4}\cdot\frac{K}{16^2} + \cdots = \frac{3}{4}K\cdot\frac{1}{1-\frac{1}{16}} = \frac{3}{4}K\cdot\frac{16}{15} = \frac{4}{5}K.$$

So $\frac{4}{5}$ of the original triangle is painted.

The triangle does **not** need to be equilateral. Joining the midpoints of any triangle produces four triangles of equal area, each exactly one quarter of the parent, so the area ratios used above hold for every triangle.

(If the painting were instead done at every level, the corner triangles would total $K$ and the whole triangle would be painted.)
