---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 507)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove that if $A$ and $B$ are similar matrices, then $A^2$ and $B^2$ are also similar.

(b) If $A^2$ and $B^2$ are similar, must $A$ and $B$ be similar? Explain.

## Hint

For (a) substitute $B = P^{-1}AP$ into $B^2$. For (b) look for a counterexample using matrices whose squares are both the identity.

## Solution

(a) If $B = P^{-1}AP$, then

$$B^2 = (P^{-1}AP)(P^{-1}AP) = P^{-1}A(PP^{-1})AP = P^{-1}A^2P,$$

so $A^2$ and $B^2$ are similar.

(b) No. Take

$$A = \begin{bmatrix} 1 & 1 \\ 0 & -1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Then $A^2 = B^2 = I$, so $A^2$ and $B^2$ are similar, but $A$ and $B$ are not similar: $B$ is diagonalizable (it has two distinct eigenvalues), while $A$ has the repeated eigenvalue $1$ with a one-dimensional eigenspace, so $A$ is not diagonalizable. Similar matrices have the same diagonalizability.
