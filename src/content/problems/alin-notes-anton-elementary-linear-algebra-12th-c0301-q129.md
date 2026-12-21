---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 129
question_label: "5.2 Exercise 23"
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

We know from Table 1 that similar matrices have the same rank. Show that the converse is false by showing that the matrices

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$

have the same rank but are not similar. [Suggestion: If they were similar, then there would be an invertible $2 \times 2$ matrix $P$ for which $AP = PB$. Show that there is no such matrix.]

## Hint

Both matrices have rank $1$. Write $P = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and compare the entries of $AP$ and $PB$.

## Solution

First, $\operatorname{rank}(A) = 1$ because only the first column of $A$ is nonzero, and $\operatorname{rank}(B) = 1$ because only the second column of $B$ is nonzero. So the two matrices have the same rank.

Suppose they were similar. Then $B = P^{-1}AP$ for some invertible $P$, that is,

$$AP = PB.$$

Write $P = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Then

$$AP = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix},$$

$$PB = \begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & a \\ 0 & c \end{bmatrix}.$$

Equating entries gives $a = 0$, $b = a = 0$, and $c = 0$. Hence

$$P = \begin{bmatrix} 0 & 0 \\ 0 & d \end{bmatrix},$$

which has determinant $0$ and is therefore not invertible. This contradicts the assumption that $P$ is invertible, so no such $P$ exists and $A$ and $B$ are not similar.

(Equivalently, the characteristic polynomials are $\lambda(\lambda - 1)$ for $A$ and $\lambda^2$ for $B$, so the two matrices have different eigenvalues.)
