---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 174
question_label: "8.3 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q174.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 490 / book p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : P_2 \to M_{22}$ be the mapping
$$T(p) = T(p(x)) = \begin{bmatrix} p(0) & p(1) \\ p(1) & p(0) \end{bmatrix}.$$
Is this an isomorphism? Justify your answer.

## Hint

Compare dimensions, and look for a nonzero polynomial with $p(0) = p(1) = 0$.

## Solution

No. The space $P_2$ has dimension $3$, while $M_{22}$ has dimension $4$, so no linear map from $P_2$ to $M_{22}$ can be onto (Theorem 8.2.2). In fact $T$ is not even one-to-one: $p(x) = x(x-1)$ is nonzero but $p(0) = p(1) = 0$, so $T(p) = 0$.
