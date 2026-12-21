---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q121.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, the distinct eigenvalues of a matrix are given. Determine whether $A$ has a dominant eigenvalue, and if so, find it.

(a) $\lambda_1 = 1, \lambda_2 = 0, \lambda_3 = -3, \lambda_4 = 2$

(b) $\lambda_1 = -3, \lambda_2 = -2, \lambda_3 = -1, \lambda_4 = 3$

## Hint

Compare absolute values: a dominant eigenvalue must have strictly the largest absolute value.

## Solution

(a) $|\lambda_3| = 3$ is larger than $1, 0, 2$, so the dominant eigenvalue is $\lambda = -3$.

(b) $|\lambda_1| = |\lambda_4| = 3$, so no eigenvalue has strictly the largest absolute value. There is no dominant eigenvalue.
