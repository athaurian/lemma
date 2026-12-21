---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q221"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-12e-es21"
question_number: 0
question_label: "T2"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 140)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Let $A_{n}$ be the $n \times n$ matrix with 2's along the main diagonal, 1's along the diagonal lines immediately above and below the main diagonal, and zeros everywhere else. Make a conjecture about the relationship between $n$ and $\det(A_{n})$.

## Hint

Compute $\det(A_{n})$ for $n = 1, 2, 3, 4$ and look for a pattern, then prove it by induction.

## Solution

For $n = 1, 2, 3$ the matrices are

$$A_{1} = \begin{bmatrix} 2 \end{bmatrix}, \quad A_{2} = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \quad A_{3} = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{bmatrix},$$

with determinants $2$, $3$ and $4$. The pattern suggests the conjecture

$$\det(A_{n}) = n + 1.$$

To justify it, expand $\det(A_{n})$ along the first row. The first term is $2\det(A_{n-1})$. For the second term, delete row $1$ and column $2$. The remaining matrix has a $1$ at the top of its first column and zeros below it, so expanding along that column gives $\det(A_{n-2})$. With the sign $(-1)^{1+2} = -1$,

$$\det(A_{n}) = 2\det(A_{n-1}) - \det(A_{n-2}),$$

where $\det(A_{0}) = 1$ (empty determinant) and $\det(A_{1}) = 2$. If $\det(A_{n-1}) = n$ and $\det(A_{n-2}) = n-1$, then

$$\det(A_{n}) = 2n - (n-1) = n+1,$$

so by induction $\det(A_{n}) = n+1$ for every $n \ge 1$.

Conjecture: $\det(A_{n}) = n + 1$.
