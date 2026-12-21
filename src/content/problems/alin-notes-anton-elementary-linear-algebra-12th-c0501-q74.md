---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Devise a method for finding two $n \times n$ matrices that are not similar. Use your method to find two $3 \times 3$ matrices that are not similar.

## Hint

Similar matrices share every similarity invariant, so any invariant on which two matrices disagree proves they are not similar.

## Solution

Method: pick any similarity invariant (determinant, trace, rank, eigenvalues, characteristic polynomial) and choose two matrices for which it has different values.

Example: take

$$A = I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}.$$

Then $\det(A) = 1$ while $\det(B) = 2$, and also $\operatorname{tr}(A) = 3$ while $\operatorname{tr}(B) = 4$. Since determinant and trace are similarity invariants, $A$ and $B$ are not similar.
