---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 149
question_label: "5.2 Exercise T1"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q149.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Generate a random $4 \times 4$ matrix $A$ and an invertible $4 \times 4$ matrix $P$ and then confirm, as stated in Table 1, that $P^{-1}AP$ and $A$ have the same

a. determinant.
b. rank.
c. nullity.
d. trace.
e. characteristic polynomial.
f. eigenvalues.

## Hint

Similar matrices share all of these invariants. Draw the matrices once, then compare each quantity for $A$ and for $B = P^{-1}AP$.

## Solution

One reproducible random draw (seed the generator with $52$, entries from $-5$ to $5$) is

$$A = \begin{bmatrix} -1 & -5 & 3 & 2 \\ 0 & 1 & -5 & -3 \\ -3 & 1 & -3 & 0 \\ 2 & 5 & -5 & -5 \end{bmatrix}, \qquad P = \begin{bmatrix} 3 & 1 & 2 & -5 \\ -2 & -4 & -3 & -3 \\ 2 & -2 & 5 & -1 \\ 2 & 2 & 1 & -4 \end{bmatrix}.$$

Here $\det(P) = 86 \neq 0$, so $P$ is invertible. Let $B = P^{-1}AP$. Direct computation gives:

a. $\det(A) = 80 = \det(B)$.
b. $\operatorname{rank}(A) = 4 = \operatorname{rank}(B)$.
c. $\operatorname{nullity}(A) = 4 - 4 = 0 = 4 - 4 = \operatorname{nullity}(B)$.
d. $\operatorname{tr}(A) = -1 + 1 - 3 - 5 = -8 = \operatorname{tr}(B)$.
e. $\det(\lambda I - A) = \lambda^4 + 8\lambda^3 + 39\lambda^2 + 110\lambda + 80 = \det(\lambda I - B)$.
f. The eigenvalues are the roots of that common characteristic polynomial, so $A$ and $B$ have the same eigenvalues with the same multiplicities.

All six quantities agree, as Table 1 predicts.
