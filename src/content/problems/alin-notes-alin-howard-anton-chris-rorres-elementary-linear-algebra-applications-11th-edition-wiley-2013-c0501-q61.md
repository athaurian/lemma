---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$.

(a) Prove: If $a \neq 0$, then the matrix $A$ has a unique $LU$-decomposition with 1's along the main diagonal of $L$.

(b) Find the $LU$-decomposition described in part (a).

## Hint

Eliminate using the first row. For uniqueness compare two decompositions and use that a matrix that is both unit lower and upper triangular is the identity.

## Solution

(a) Existence. With $a \neq 0$,
$$A = \begin{bmatrix} 1 & 0 \\ c/a & 1 \end{bmatrix}\begin{bmatrix} a & b \\ 0 & d - \frac{bc}{a} \end{bmatrix}.$$

Uniqueness. Suppose $A = L_1U_1 = L_2U_2$ with each $L_i$ unit lower triangular and $U_i$ upper triangular. Then
$$L_2^{-1}L_1 = U_2U_1^{-1}.$$
The left side is unit lower triangular and the right side is upper triangular, so both are diagonal. A unit lower triangular diagonal matrix is $I$, hence $L_2^{-1}L_1 = I$ and $U_2U_1^{-1} = I$. Therefore $L_1 = L_2$ and $U_1 = U_2$.

(b) The decomposition is
$$L = \begin{bmatrix} 1 & 0 \\ c/a & 1 \end{bmatrix}, \qquad U = \begin{bmatrix} a & b \\ 0 & \frac{ad - bc}{a} \end{bmatrix}.$$
