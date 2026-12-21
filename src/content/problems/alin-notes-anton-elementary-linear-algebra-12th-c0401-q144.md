---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 144
question_label: "7.3 Exercise 28"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q144.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, use Theorem 7.3.4 to classify the matrix as positive definite, negative definite, or indefinite.

28. a. $A = \begin{bmatrix} 4 & 1 & -1 \\ 1 & 2 & 1 \\ -1 & 1 & 2 \end{bmatrix}$

b. $A = \begin{bmatrix} -4 & -1 & 1 \\ -1 & -2 & -1 \\ 1 & -1 & -2 \end{bmatrix}$

## Hint

Theorem 7.3.4 says a symmetric matrix is positive definite exactly when all leading principal minors are positive, and negative definite exactly when those minors alternate in sign starting with a negative first minor.

## Solution

**a.** The leading principal minors are
$$\Delta_1 = 4, \qquad \Delta_2 = 8 - 1 = 7, \qquad \Delta_3 = 4(4 - 1) - 1(2 + 1) - 1(1 + 2) = 6.$$
All are positive, so the matrix is **positive definite**.

**b.** The leading principal minors are
$$\Delta_1 = -4, \qquad \Delta_2 = 8 - 1 = 7, \qquad \Delta_3 = -4(4 - 1) + 1(2 + 1) + 1(1 + 2) = -6.$$
The signs alternate $-$, $+$, $-$ starting with a negative first minor, so the matrix is **negative definite**.
