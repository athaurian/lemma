---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1, Exercise Set 9.1"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es91"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs.

Let

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}.$$

(a) Prove: If $a \neq 0$, then the matrix $A$ has a unique $LU$-decomposition with 1's along the main diagonal of $L$.

(b) Find the $LU$-decomposition described in part (a).

## Hint

For uniqueness, compare two decompositions and use that the inverse of a unit lower triangular matrix is unit lower triangular.

## Solution

(a) Existence: if $a \neq 0$, the single row operation $R_2 - \frac{c}{a}R_1$ clears the $(2,1)$-entry, so $A = LU$ with $L$ unit lower triangular and $U$ upper triangular.

Uniqueness: suppose $A = L_1U_1 = L_2U_2$ with both $L_i$ unit lower triangular and both $U_i$ upper triangular. Then $L_2^{-1}L_1 = U_2U_1^{-1}$. The left side is unit lower triangular, and the right side is upper triangular. A matrix that is both lower and upper triangular is diagonal. The left side has $1$'s on its diagonal, so the diagonal matrix is $I$: $L_2^{-1}L_1 = I$ and $U_2U_1^{-1} = I$. Hence $L_1 = L_2$ and $U_1 = U_2$.

(b)

$$L = \begin{bmatrix} 1 & 0 \\ c/a & 1 \end{bmatrix}, \qquad U = \begin{bmatrix} a & b \\ 0 & d - \frac{bc}{a} \end{bmatrix},$$

which indeed multiplies back to $A$.
