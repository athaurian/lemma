---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 130
question_label: "5.2 Exercise 24"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

We know from Table 1 that similar matrices have the same eigenvalues. Use the method of Exercise 23 to show that the converse is false by showing that the matrices

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$

have the same eigenvalues but are not similar.

## Hint

Both matrices are triangular with diagonal entries $1$, so both have only the eigenvalue $1$. Then assume $AP = PB$ and compare entries.

## Solution

Both matrices are triangular with diagonal entries $1$ and $1$, so both have the single eigenvalue $\lambda = 1$ with algebraic multiplicity $2$. In particular, they have the same eigenvalues.

Suppose they were similar. Then $AP = PB$ for some invertible $P = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Since $B = I$,

$$AP = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} a + c & b + d \\ c & d \end{bmatrix},$$

$$PB = \begin{bmatrix} a & b \\ c & d \end{bmatrix}.$$

Equating entries gives $a + c = a$ and $b + d = b$, so $c = 0$ and $d = 0$. Hence

$$P = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix},$$

which has determinant $0$ and is not invertible. This contradiction shows that no such $P$ exists, so $A$ and $B$ are not similar.

(Equivalently, if $A$ were similar to $B = I$, then $A = PIP^{-1} = I$, which is false.)
