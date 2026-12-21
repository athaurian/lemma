---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 90
question_label: "8.1 Exercise 26"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q90.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 25–26, let $T_A : \mathbb{R}^{4} \to \mathbb{R}^{3}$ be multiplication by $A$. Find a basis for the kernel of $T_A$, and then find a basis for the range of $T_A$ that consists of column vectors of $A$.

$$A = \begin{bmatrix} 1 & 1 & 0 & 1 \\ -2 & 4 & 2 & 2 \\ -1 & 8 & 3 & 5 \end{bmatrix}$$

## Hint

Reduce $A$ to row echelon form. Free variables give the kernel, pivot columns give the range.

## Solution

Row reduction gives
$$A \sim \begin{bmatrix} 1 & 0 & -\frac{1}{3} & \frac{1}{3} \\[2pt] 0 & 1 & \frac{1}{3} & \frac{2}{3} \\[2pt] 0 & 0 & 0 & 0 \end{bmatrix},$$
so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 2$.

**Kernel:** with $x_3$ and $x_4$ free,
$$\mathbf{x} = x_3\left(\frac13, -\frac13, 1, 0\right) + x_4\left(-\frac13, -\frac23, 0, 1\right),$$
so a basis is $\{(1, -1, 3, 0),\ (-1, -2, 0, 3)\}$.

**Range:** the pivot columns are columns 1 and 2, so
$$\left\{\begin{bmatrix} 1 \\ -2 \\ -1 \end{bmatrix}, \begin{bmatrix} 1 \\ 4 \\ 8 \end{bmatrix}\right\}$$
is a basis for the range consisting of column vectors of $A$.
