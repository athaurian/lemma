---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 88
question_label: "8.1 Exercise 24"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q88.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, let $T$ be multiplication by the matrix $A$. Find

a. a basis for the range of $T$.

b. a basis for the kernel of $T$.

c. the rank and nullity of $T$.

d. the rank and nullity of $A$.

$$A = \begin{bmatrix} 2 & 0 & -1 \\ 4 & 0 & -2 \\ 20 & 0 & 0 \end{bmatrix}$$

## Hint

Notice that the second column is zero and the second row is twice the first.

## Solution

Row reduction gives
$$\begin{bmatrix} 2 & 0 & -1 \\ 4 & 0 & -2 \\ 20 & 0 & 0 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix},$$
so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 1$.

**a.** Pivot columns 1 and 3 of $A$: $\{(2,4,20), (-1,-2,0)\}$ is a basis for the range.

**b.** From the reduced form, $x_1 = 0$, $x_3 = 0$, and $x_2$ is free, so $\{(0,1,0)\}$ is a basis for the kernel.

**c. and d.** $\operatorname{rank}(T) = \operatorname{rank}(A) = 2$ and $\operatorname{nullity}(T) = \operatorname{nullity}(A) = 1$.
