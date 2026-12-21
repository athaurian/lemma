---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q022"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 22
question_label: "4.9 Exercise 22"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q022.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

22. Let $T: \mathbb{R}^2 \to \mathbb{R}^3$ be the linear transformation defined by the formula
$$T(x_1, x_2) = (x_1 + 3x_2,\ x_1 - x_2,\ x_1).$$

a. Find the rank of the standard matrix for $T$.

b. Find the nullity of the standard matrix for $T$.

## Hint

The standard matrix has columns $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. Its rank is the dimension of the span of those columns, and its nullity is $2$ minus the rank.

## Solution

The standard matrix is
$$A = \begin{bmatrix} 1 & 3 \\ 1 & -1 \\ 1 & 0 \end{bmatrix},$$
whose columns are $T(\mathbf{e}_1) = (1, 1, 1)$ and $T(\mathbf{e}_2) = (3, -1, 0)$.

**a.** The two columns are not multiples of each other, for instance the $2 \times 2$ minor $\det\begin{bmatrix} 1 & 3 \\ 1 & -1 \end{bmatrix} = -1 - 3 = -4 \ne 0$. So the columns are linearly independent and $\operatorname{rank}(A) = 2$.

**b.** Since $n = 2$, $\operatorname{nullity}(A) = 2 - 2 = 0$. Equivalently, $T(x_1, x_2) = \mathbf{0}$ forces $x_1 = 0$ from the third component, then $x_2 = 0$ from the first.
