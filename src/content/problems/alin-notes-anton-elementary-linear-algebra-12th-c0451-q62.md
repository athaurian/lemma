---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 62
question_label: "Supplementary Exercise 13"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $a$, $b$, and $c$ for which the matrix
$$\begin{bmatrix} a & \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\[4pt] b & \frac{1}{\sqrt{6}} & \frac{1}{\sqrt{6}} \\[4pt] c & \frac{1}{\sqrt{3}} & \frac{1}{\sqrt{3}} \end{bmatrix}$$
is orthogonal. Are the values of $a$, $b$, and $c$ unique? Explain.

## Hint

The second and third columns are already orthonormal, so $(a,b,c)$ must be a unit vector orthogonal to both of them.

## Solution

The second and third columns are orthonormal. For the matrix to be orthogonal the first column $(a,b,c)$ must be orthogonal to them and have norm $1$:
$$a\cdot\frac{1}{\sqrt2} + b\cdot\frac{1}{\sqrt6} + c\cdot\frac{1}{\sqrt3} = 0, \qquad -a\cdot\frac{1}{\sqrt2} + b\cdot\frac{1}{\sqrt6} + c\cdot\frac{1}{\sqrt3} = 0.$$
Subtracting gives $a = 0$, and then $b/\sqrt6 + c/\sqrt3 = 0$, so $b = -c\sqrt2$. The unit condition $b^{2}+c^{2} = 1$ gives $3c^{2} = 1$, so $c = \pm\frac{1}{\sqrt3}$ and $b = \mp\sqrt{\frac{2}{3}}$.

Hence $(a,b,c) = \left(0, -\sqrt{\frac23}, \frac{1}{\sqrt3}\right)$ or $\left(0, \sqrt{\frac23}, -\frac{1}{\sqrt3}\right)$. The values are not unique: the two solutions differ by the sign of the first column, and both give orthogonal matrices.
