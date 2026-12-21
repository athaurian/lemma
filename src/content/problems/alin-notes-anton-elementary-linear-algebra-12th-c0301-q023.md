---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q023"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 23
question_label: "4.9 Exercise 23"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q023.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Let $T: \mathbb{R}^5 \to \mathbb{R}^3$ be the linear transformation defined by the formula
$$T(x_1, x_2, x_3, x_4, x_5) = (x_1 + x_2,\ x_2 + x_3 + x_4,\ x_4 + x_5).$$

a. Find the rank of the standard matrix for $T$.

b. Find the nullity of the standard matrix for $T$.

## Hint

Build the standard matrix from $T(\mathbf{e}_1), \dots, T(\mathbf{e}_5)$, then row reduce it.

## Solution

The standard matrix is
$$A = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 & 1 \end{bmatrix}.$$

**a.** The three rows are nonzero, and each contains a leading entry in a column where the rows above have zeros: row 1 in column 1, row 2 in column 2, row 3 in column 4. Hence the rows are linearly independent and $\operatorname{rank}(A) = 3$.

**b.** Since $n = 5$, $\operatorname{nullity}(A) = 5 - 3 = 2$.
