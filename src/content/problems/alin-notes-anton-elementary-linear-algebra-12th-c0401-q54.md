---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 54
question_label: "7.1 Exercise 5"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q54.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, show that the matrix is orthogonal three ways: first by calculating $A^TA$, then by using part (b) of Theorem 7.1.1, and then by using part (c) of Theorem 7.1.1.

5. $A = \begin{bmatrix} 4/5 & 0 & -3/5 \\ -9/25 & 4/5 & -12/25 \\ 12/25 & 3/5 & 16/25 \end{bmatrix}$

## Hint

Compute $A^TA$ directly, then check separately that the rows and the columns are orthonormal sets. Parts (b) and (c) of Theorem 7.1.1 are exactly those two conditions.

## Solution

First,
$$A^TA = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = I,$$
so $A$ is orthogonal.

For part (b), the rows are $r_1 = (4/5, 0, -3/5)$, $r_2 = (-9/25, 4/5, -12/25)$, and $r_3 = (12/25, 3/5, 16/25)$. Each has norm 1,
$$\|r_1\|^2 = \frac{16+9}{25} = 1, \quad \|r_2\|^2 = \frac{81+400+144}{625} = 1, \quad \|r_3\|^2 = \frac{144+225+256}{625} = 1,$$
and the pairwise dot products vanish,
$$r_1\cdot r_2 = -\frac{36}{125}+\frac{36}{125} = 0, \quad r_1\cdot r_3 = \frac{48}{125}-\frac{48}{125} = 0, \quad r_2\cdot r_3 = -\frac{108}{625}+\frac{300}{625}-\frac{192}{625} = 0.$$
So the rows form an orthonormal set.

For part (c), the columns are $c_1 = (4/5, -9/25, 12/25)$, $c_2 = (0, 4/5, 3/5)$, and $c_3 = (-3/5, -12/25, 16/25)$. Again
$$\|c_1\|^2 = \frac{400+81+144}{625} = 1, \quad \|c_2\|^2 = \frac{16+9}{25} = 1, \quad \|c_3\|^2 = \frac{225+144+256}{625} = 1,$$
and
$$c_1\cdot c_2 = -\frac{36}{125}+\frac{36}{125} = 0, \quad c_1\cdot c_3 = -\frac{300}{625}+\frac{108}{625}+\frac{192}{625} = 0, \quad c_2\cdot c_3 = -\frac{48}{125}+\frac{48}{125} = 0.$$
So the columns form an orthonormal set as well.
