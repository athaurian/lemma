---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 89
question_label: "8.1 Exercise 25"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q89.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, let $T_A : \mathbb{R}^{4} \to \mathbb{R}^{3}$ be multiplication by $A$. Find a basis for the kernel of $T_A$, and then find a basis for the range of $T_A$ that consists of column vectors of $A$.

$$A = \begin{bmatrix} 1 & 2 & -1 & -2 \\ -3 & 1 & 3 & 4 \\ -3 & 8 & 4 & 2 \end{bmatrix}$$

## Hint

Compute the reduced row echelon form of $A$, use it to read the null space, and take the pivot columns of $A$ for the range.

## Solution

Row reduction gives
$$A \sim \begin{bmatrix} 1 & 0 & 0 & -\frac{10}{7} \\[2pt] 0 & 1 & 0 & -\frac{2}{7} \\[2pt] 0 & 0 & 1 & 0 \end{bmatrix},$$
so $\operatorname{rank}(A) = 3$ and $\operatorname{nullity}(A) = 1$.

**Kernel:** with $x_4$ free, $\mathbf{x} = x_4\left(\frac{10}{7}, \frac{2}{7}, 0, 1\right)$, so $\{(10, 2, 0, 7)\}$ is a basis.

**Range:** the pivot columns are columns 1, 2, and 3, so
$$\left\{\begin{bmatrix} 1 \\ -3 \\ -3 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ 8 \end{bmatrix}, \begin{bmatrix} -1 \\ 3 \\ 4 \end{bmatrix}\right\}$$
is a basis for the range consisting of column vectors of $A$.
