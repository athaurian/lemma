---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 96
question_label: "8.1 Exercise 32"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q96.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For a positive integer $n > 1$, let $T : M_{nn} \to \mathbb{R}$ be the linear transformation defined by $T(A) = \operatorname{tr}(A)$, where $A$ is an $n \times n$ matrix with real entries. Determine the dimension of $\ker(T)$.

## Hint

$T$ is onto $\mathbb{R}$, and the dimension theorem applies to the $n^{2}$-dimensional domain.

## Solution

The trace map is onto $\mathbb{R}$ since $T(I) = n \neq 0$, so $\operatorname{rank}(T) = 1$. By the dimension theorem,
$$\dim(\ker(T)) = \dim(M_{nn}) - \operatorname{rank}(T) = n^{2} - 1.$$
