---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q99"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 60
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q99.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Let $A$ be the matrix
$$A=\begin{bmatrix}0&\tfrac12&\tfrac13\\\tfrac14&0&\tfrac15\\\tfrac16&\tfrac17&0\end{bmatrix}$$
Discuss the behavior of $A^k$ as $k$ increases indefinitely, that is, as $k\to\infty$.

## Hint

Compare the row sums with 1, or look at the eigenvalues.

## Solution

Every row sum is less than $1$: $\tfrac12+\tfrac13=\tfrac56$, $\tfrac14+\tfrac15=\tfrac{9}{20}$, $\tfrac16+\tfrac17=\tfrac{13}{42}$. Hence for the maximum row sum norm, $\|A\|_\infty=\tfrac56<1$, and $\|A^k\|_\infty\le\|A\|_\infty^k=(\tfrac56)^k$.

Therefore $A^k\to0$ as $k\to\infty$: every entry of $A^k$ tends to $0$. Equivalently, all eigenvalues of $A$ have absolute value less than $1$.
