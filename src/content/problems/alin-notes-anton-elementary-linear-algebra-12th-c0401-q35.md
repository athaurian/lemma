---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 35
question_label: "6 Supplementary Exercise 7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q35.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. Let $R^3$ have the Euclidean inner product. Find two vectors of length $1$ each of which is orthogonal to all three of the vectors $u_1 = (1, 1, -1)$, $u_2 = (-2, -1, 2)$, and $u_3 = (-1, 0, 1)$.

## Hint

Notice that $u_3 = u_1 + u_2$, so it suffices to be orthogonal to $u_1$ and $u_2$. The orthogonal complement of a plane in $R^3$ is a line, so the two unit vectors are the two directions along that line.

## Solution

Since $u_3 = u_1 + u_2$, a vector orthogonal to $u_1$ and $u_2$ is automatically orthogonal to $u_3$. The common orthogonal complement is spanned by
$$u_1 \times u_2 = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ 1 & 1 & -1 \\ -2 & -1 & 2 \end{vmatrix} = (1, 0, 1).$$
The two unit vectors are the two directions of this line,
$$\pm\frac{(1, 0, 1)}{\|(1, 0, 1)\|} = \pm\left(\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right).$$
Directly, $(1,0,1)\cdot u_1 = 0$, $(1,0,1)\cdot u_2 = 0$, and $(1,0,1)\cdot u_3 = 0$, so these are the desired vectors.
