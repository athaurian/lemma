---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, the distinct eigenvalues of a matrix are given. Determine whether $A$ has a dominant eigenvalue, and if so, find it.

(a) $\lambda_1 = 7, \lambda_2 = 3, \lambda_3 = -8, \lambda_4 = 1$

(b) $\lambda_1 = -5, \lambda_2 = 3, \lambda_3 = 2, \lambda_4 = 5$

## Hint

An eigenvalue is dominant when its absolute value is strictly greater than the absolute values of all the others.

## Solution

(a) $|\lambda_3| = 8$ is larger than $7, 3, 1$, so the dominant eigenvalue is $\lambda = -8$.

(b) $|\lambda_1| = |-5| = 5 = |\lambda_4|$, so no single eigenvalue has strictly the largest absolute value. There is no dominant eigenvalue.
