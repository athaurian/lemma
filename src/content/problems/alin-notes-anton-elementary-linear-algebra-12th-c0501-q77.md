---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q77.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that vectors in $R^3$ are denoted by $1 \times 3$ matrices, and define $T : R^3 \to R^3$ by

$$T([x_1 \quad x_2 \quad x_3]) = [x_1 \quad x_2 \quad x_3]\begin{bmatrix} -1 & 2 & 4 \\ 3 & 0 & 1 \\ 2 & 2 & 5 \end{bmatrix}.$$

(a) Find a basis for the kernel of $T$.

(b) Find a basis for the range of $T$.

## Hint

The kernel is the left null space of the coefficient matrix $M$, and the range is its row space.

## Solution

Let $M = \begin{bmatrix} -1 & 2 & 4 \\ 3 & 0 & 1 \\ 2 & 2 & 5 \end{bmatrix}$. Its third row is the sum of the first two, so $\det(M) = 0$, and $\operatorname{rank}(M) = 2$.

(a) The kernel consists of all $x$ with $xM = 0$, that is, $M^Tx^T = 0$. Solving gives the one-dimensional solution space

$$\{(1, 1, -1)\}.$$

So a basis for the kernel is $\{(1, 1, -1)\}$.

(b) The range is the row space of $M$ (equivalently the column space of $M^T$), which is spanned by the first two independent rows:

$$\{(-1, 2, 4), (3, 0, 1)\}.$$
