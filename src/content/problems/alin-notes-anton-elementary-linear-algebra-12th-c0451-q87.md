---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 87
question_label: "8.1 Exercise 23"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q87.py"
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

$$A = \begin{bmatrix} 1 & -1 & 3 \\ 5 & 6 & -4 \\ 7 & 4 & 2 \end{bmatrix}$$

## Hint

Reduce $A$ to row echelon form. Pivot columns of $A$ give a basis for the range, and the null space basis gives the kernel.

## Solution

Since $T(\mathbf{x}) = A\mathbf{x}$, both $T$ and $A$ have the same rank and nullity. Row reduction gives
$$\begin{bmatrix} 1 & -1 & 3 \\ 5 & 6 & -4 \\ 7 & 4 & 2 \end{bmatrix} \sim \begin{bmatrix} 1 & 0 & \frac{14}{11} \\[2pt] 0 & 1 & -\frac{19}{11} \\[2pt] 0 & 0 & 0 \end{bmatrix},$$
so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 1$.

**a.** Pivot columns 1 and 2 of $A$: $\{(1,5,7), (-1,6,4)\}$ is a basis for the range.

**b.** The null space is spanned by $\left(-\frac{14}{11}, \frac{19}{11}, 1\right)$, equivalently $\{(-14, 19, 11)\}$.

**c. and d.** $\operatorname{rank}(T) = \operatorname{rank}(A) = 2$ and $\operatorname{nullity}(T) = \operatorname{nullity}(A) = 1$.
