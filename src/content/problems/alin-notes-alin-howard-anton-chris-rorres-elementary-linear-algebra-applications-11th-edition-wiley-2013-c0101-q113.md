---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the equation of the line through the distinct points $(a_1, b_1)$ and $(a_2, b_2)$ can be written as
$$\begin{vmatrix} x & y & 1 \\ a_1 & b_1 & 1 \\ a_2 & b_2 & 1 \end{vmatrix} = 0.$$

## Hint

Expand the determinant along the first row and identify a linear equation in $x$ and $y$.

## Solution

Expanding along the first row,

$$\begin{vmatrix} x & y & 1 \\ a_1 & b_1 & 1 \\ a_2 & b_2 & 1 \end{vmatrix} = x(b_1 - b_2) - y(a_1 - a_2) + (a_1 b_2 - a_2 b_1) = 0.$$

This is a linear equation in $x$ and $y$. Its coefficients $(b_1 - b_2, -(a_1 - a_2))$ are not both zero, because otherwise $a_1 = a_2$ and $b_1 = b_2$, contradicting that the points are distinct. So the solution set is a line.

Each of the two given points lies on this line: substituting $(x, y) = (a_1, b_1)$ or $(a_2, b_2)$ makes two rows of the determinant equal, so the determinant vanishes.

Finally, through two distinct points there is exactly one line. The equation above describes a line passing through both points, so it must be the equation of that line.
