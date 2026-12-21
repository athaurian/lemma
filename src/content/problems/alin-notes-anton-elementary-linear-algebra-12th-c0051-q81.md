---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

42. If $A$ is a square matrix and $n$ is a positive integer, is it true that $(A^n)^T=(A^T)^n$? Justify your answer.

## Hint

Use induction and $(XY)^T=Y^TX^T$.

## Solution

Yes. For $n=1$, $(A^1)^T=A^T=(A^T)^1$. If $(A^n)^T=(A^T)^n$, then
$$(A^{n+1})^T=(A^nA)^T=A^T(A^n)^T=A^T(A^T)^n=(A^T)^{n+1}.$$
By induction the identity holds for every positive integer $n$.
