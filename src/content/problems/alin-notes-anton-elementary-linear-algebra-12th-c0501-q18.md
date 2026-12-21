---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

Find two nonzero $2 \times 2$ matrices (different from those in Exercise 1) that are not similar, and explain why they are not.

## Hint

Two matrices with different traces cannot be similar.

## Solution

Take

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}.$$

Both are nonzero and singular, but $\operatorname{tr}(A) = 1$ while $\operatorname{tr}(B) = 0$. The trace is a similarity invariant, since $\operatorname{tr}(P^{-1}AP) = \operatorname{tr}(A)$, so $A$ and $B$ cannot be similar.
