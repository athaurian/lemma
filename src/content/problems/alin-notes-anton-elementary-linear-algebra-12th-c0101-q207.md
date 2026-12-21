---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "determinants"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that the equation of the line through the distinct points $(a_{1}, b_{1})$ and $(a_{2}, b_{2})$ can be written as

$$\begin{vmatrix} x & y & 1 \\ a_{1} & b_{1} & 1 \\ a_{2} & b_{2} & 1 \end{vmatrix} = 0.$$

## Hint

Expand the determinant along the first row and identify a linear equation in $x$ and $y$.

## Solution

Expanding along the first row,

$$\begin{vmatrix} x & y & 1 \\ a_{1} & b_{1} & 1 \\ a_{2} & b_{2} & 1 \end{vmatrix} = x(b_{1} - b_{2}) - y(a_{1} - a_{2}) + (a_{1}b_{2} - a_{2}b_{1}) = 0.$$

This is a linear equation in $x$ and $y$. Its coefficients $(b_{1} - b_{2}, -(a_{1} - a_{2}))$ are not both zero, because otherwise $a_{1} = a_{2}$ and $b_{1} = b_{2}$, contradicting that the points are distinct. So the solution set is a line.

Each of the two given points lies on this line: substituting $(x, y) = (a_{1}, b_{1})$ or $(x, y) = (a_{2}, b_{2})$ makes two rows of the determinant equal, so the determinant vanishes.

Finally, two distinct points determine exactly one line. The equation above describes a line containing both points, so it must be the equation of that line.
