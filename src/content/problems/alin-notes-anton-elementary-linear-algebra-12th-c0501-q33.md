---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 33
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q33.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 507)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

Use the matrices $A$ and $P$ given below to construct a matrix $B = P^{-1}AP$ that is similar to $A$, and confirm, in accordance with Table 1, that $A$ and $B$ have the same determinant, trace, rank, characteristic equation, and eigenvalues.

$$A = \begin{bmatrix} -13 & -60 & -60 \\ 10 & 42 & 40 \\ -5 & -20 & -18 \end{bmatrix} \quad \text{and} \quad P = \begin{bmatrix} 1 & -1 & 1 \\ 2 & -1 & -1 \\ -1 & -1 & 0 \end{bmatrix}$$

## Hint

Compute $P^{-1}$, multiply $B = P^{-1}AP$, then compare the five listed invariants of $A$ and $B$.

## Solution

Since $\det(P) = -5$,

$$P^{-1} = \begin{bmatrix} 1/5 & 1/5 & -2/5 \\ -1/5 & -1/5 & -3/5 \\ 3/5 & -2/5 & -1/5 \end{bmatrix},$$

and

$$B = P^{-1}AP = \begin{bmatrix} 7 & -9 & -3 \\ 20 & -34 & -12 \\ -60 & 108 & 38 \end{bmatrix}.$$

Comparing the invariants:

- $\det(A) = \det(B) = 28$
- $\operatorname{tr}(A) = \operatorname{tr}(B) = 11$
- $\operatorname{rank}(A) = \operatorname{rank}(B) = 3$
- characteristic polynomial: $(\lambda - 7)(\lambda - 2)^2$ for both
- eigenvalues: $\lambda = 7$ and $\lambda = 2$ (double) for both
