---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 45
question_label: "7.5 Exercise 45"
points: null
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs.

a. Prove that $\det(\overline{A}) = \overline{\det(A)}$.

b. Use the result in part (a) and the fact that a square matrix and its transpose have the same determinant to prove that $\det(A^{*}) = \overline{\det(A)}$.

## Hint

The determinant is a polynomial in the entries, and conjugation fixes sums and products of integers.

## Solution

**a.** The determinant is a sum of terms, each a product of entries with signs $\pm 1$,
$$\det(\overline{A}) = \sum_{\sigma} \operatorname{sgn}(\sigma)\prod_{j}\overline{a_{j\sigma(j)}} = \sum_{\sigma} \operatorname{sgn}(\sigma)\overline{\prod_{j}a_{j\sigma(j)}} = \overline{\sum_{\sigma}\operatorname{sgn}(\sigma)\prod_{j}a_{j\sigma(j)}} = \overline{\det(A)},$$
since conjugation preserves sums and products.

**b.** Using part (a) and $\det(B^{T}) = \det(B)$,
$$\det(A^{*}) = \det(\overline{A}^{T}) = \det(\overline{A}) = \overline{\det(A)}.$$
