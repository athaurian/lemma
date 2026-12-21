---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 148
question_label: "6.2 Exercise T1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q148.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. We know that the row space and null space of a matrix are orthogonal complements relative to the Euclidean inner product. Confirm this fact for the matrix

$$A = \begin{bmatrix} 2 & -1 & 3 & 5 \\ 4 & -3 & 1 & 3 \\ 3 & -2 & 3 & 4 \\ 4 & -1 & 15 & 17 \\ 7 & -6 & -7 & 0 \end{bmatrix}$$

b. Find a basis for the orthogonal complement of the column space of $A$.

## Hint

For (a) compare dimensions and check that every null space vector is orthogonal to every row. For (b) use that the orthogonal complement of the column space is the null space of $A^T$.

## Solution

a. Row reduction gives $\operatorname{rank}(A) = 3$, so the null space has dimension $4-3 = 1$, with basis $\{(-6,-7,0,1)\}$. This vector is orthogonal to each row:

$$(2,-1,3,5)\cdot(-6,-7,0,1) = -12+7+0+5 = 0,$$

and similarly for the other rows (all dot products vanish). Since the row space has dimension 3, the null space has dimension 1, and they are mutually orthogonal in $R^4$, they are orthogonal complements.

b. The orthogonal complement of $\operatorname{col}(A)$ is $\operatorname{null}(A^T)$, a 2-dimensional space with basis

$$\{(-2, 3, -4, 1, 0),\ (-1, -5, 5, 0, 1)\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q148.py` checks the ranks, orthogonality, and the null space of $A^T$.
