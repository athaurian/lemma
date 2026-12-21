---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

30. Show that
$$A=\begin{bmatrix}0&a&0&0&0\\b&0&c&0&0\\0&d&0&e&0\\0&0&f&0&g\\0&0&0&h&0\end{bmatrix}$$
is not invertible for any values of the entries.

## Hint

Look at the positions of the possible nonzero entries and use the permutation expansion of the determinant.

## Solution

Every nonzero entry $a_{ij}$ of $A$ has $i+j$ odd: the nonzero positions are $(1,2),(2,1),(2,3),(3,2),(3,4),(4,3),(4,5),(5,4)$.

In the expansion $\det(A)=\sum_\sigma\operatorname{sgn}(\sigma)\prod_i a_{i\sigma(i)}$, a nonzero term requires $a_{i\sigma(i)}\neq0$ for every $i$, so $i+\sigma(i)$ must be odd for every $i$. Then $\sigma$ maps each odd index to an even one and each even index to an odd one. But there are three odd indices and only two even ones, so no permutation can do this. Every term of the expansion is zero, hence $\det(A)=0$ and $A$ is not invertible.
