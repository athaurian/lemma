---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q024"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 24
question_label: "4.9 Exercise 24"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q024.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. Discuss how the rank of $A$ varies with $t$.

a. $A = \begin{bmatrix} 1 & 1 & t \\ 1 & t & 1 \\ t & 1 & 1 \end{bmatrix}$

b. $A = \begin{bmatrix} t & 3 & -1 \\ 3 & 6 & -2 \\ -1 & -3 & t \end{bmatrix}$

## Hint

For a square matrix the rank is 3 exactly when the determinant is nonzero. Compute $\det(A)$, find its roots, and examine the rank separately at each root.

## Solution

**a.** Expanding the determinant,
$$\det(A) = 1(t - 1) - 1(1 - t) + t(1 - t^2) = 2(t - 1) + t(1 - t)(1 + t) = -(t - 1)^2(t + 2).$$
- If $t \ne 1$ and $t \ne -2$, then $\det(A) \ne 0$, so $\operatorname{rank}(A) = 3$.
- If $t = 1$, then every entry is 1, so $\operatorname{rank}(A) = 1$.
- If $t = -2$, then every row sums to 0, so the rows are dependent and $\operatorname{rank}(A) \le 2$. The minor $\det\begin{bmatrix} 1 & 1 \\ 1 & -2 \end{bmatrix} = -3 \ne 0$, so $\operatorname{rank}(A) = 2$.

**b.** Expanding,
$$\det(A) = t(6t - 6) - 3(3t - 2) + (-1)(-9 + 6) = 6t^2 - 15t + 9 = 3(t - 1)(2t - 3).$$
- If $t \ne 1$ and $t \ne \frac{3}{2}$, then $\det(A) \ne 0$, so $\operatorname{rank}(A) = 3$.
- If $t = 1$, the third row is the negative of the first, and the minor $\det\begin{bmatrix} 1 & 3 \\ 3 & 6 \end{bmatrix} = -3 \ne 0$, so $\operatorname{rank}(A) = 2$.
- If $t = \frac{3}{2}$, the second row is twice the first, and the minor $\det\begin{bmatrix} \frac{3}{2} & 3 \\ -1 & -3 \end{bmatrix} = -\frac{9}{2} + 3 = -\frac{3}{2} \ne 0$, so $\operatorname{rank}(A) = 2$.
