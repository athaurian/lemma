---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

34. Let $A$ be an $n\times n$ symmetric matrix.

(a) Show that $A^2$ is symmetric.

(b) Show that $2A^2-3A+I$ is symmetric.

## Hint

Use $(PQ)^T=Q^TP^T$, $(P+Q)^T=P^T+Q^T$, $(cP)^T=cP^T$ and $A^T=A$.

## Solution

(a) By the transpose rule for products,

$$(A^2)^T=(AA)^T=A^TA^T=A\cdot A=A^2$$

so $A^2$ is symmetric.

(b) Using (a) and the linearity of the transpose,

$$(2A^2-3A+I)^T=2(A^2)^T-3A^T+I^T=2A^2-3A+I$$

so $2A^2-3A+I$ is symmetric.
