---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 138
question_label: "8.2 Exercise 34"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q138.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : M_{22} \to P_1$ and $T_2 : P_1 \to \mathbb{R}^{3}$ be the linear transformations given by
$$T_1\left(\begin{bmatrix} a & b \\ c & d \end{bmatrix}\right) = (a+b) + (c+d)x$$
and $T_2(a+bx) = (a,b,a)$.

a. Find the formula for $T_2 \circ T_1$.

b. Show that $T_2 \circ T_1$ is not one-to-one by finding distinct $2 \times 2$ matrices $A$ and $B$ such that
$$(T_2 \circ T_1)(A) = (T_2 \circ T_1)(B).$$

c. Show that $T_2 \circ T_1$ is not onto by finding a vector $(a,b,c)$ in $\mathbb{R}^{3}$ that is not in the range of $T_2 \circ T_1$.

## Hint

The first component of $(T_2 \circ T_1)(A)$ equals the third.

## Solution

**a.** $(T_2 \circ T_1)(A) = T_2((a+b)+(c+d)x) = (a+b,\ c+d,\ a+b)$.

**b.** Take $A = \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 1 & -1 \end{bmatrix}$. They are distinct, but both give $(0, 0, 0)$.

**c.** The vector $(1,0,0)$ is not in the range, since every image $(a+b, c+d, a+b)$ has equal first and third components.
