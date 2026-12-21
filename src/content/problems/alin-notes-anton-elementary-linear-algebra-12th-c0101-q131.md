---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $C$ is an $n \times n$ matrix whose entries are nonnegative and whose row sums are less than 1, then $I - C$ is invertible and has nonnegative entries. [Hint: $(A^T)^{-1} = (A^{-1})^T$ for any invertible matrix $A$.]

## Hint

Apply the Leontief invertibility theorem to $C^T$, whose column sums are the row sums of $C$, and transpose the inverse.

## Solution

Let $C$ be nonnegative with all row sums less than 1. The column sums of $C^T$ equal the row sums of $C$, so every column sum of $C^T$ is less than 1, and $C^T$ is nonnegative. By the Leontief theorem applied to the consumption matrix $C^T$, the matrix $I - C^T$ is invertible and every entry of $(I - C^T)^{-1}$ is nonnegative.

Now $(I - C)^T = I^T - C^T = I - C^T$, so
$$\det(I - C) = \det((I - C)^T) = \det(I - C^T) \neq 0,$$
which shows that $I - C$ is invertible. Using the hint with $A = I - C$,
$$(A^{-1})^T = (A^T)^{-1} = (I - C^T)^{-1},$$
and transposing both sides gives
$$(I - C)^{-1} = A^{-1} = ((I - C^T)^{-1})^T.$$
Since $(I - C^T)^{-1}$ has nonnegative entries, so does its transpose. Hence $I - C$ is invertible and has nonnegative entries.
