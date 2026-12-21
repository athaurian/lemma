---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q210"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 90)"
rubric_files: []
has_diagram: false
---

## Problem

47. Prove: If $A^TA=A$, then $A$ is symmetric and $A=A^2$.

## Hint

Take the transpose of both sides of the equation and use the fact that $A^TA$ is always symmetric.

## Solution

Assume $A^TA=A$. The product $A^TA$ is symmetric, because

$$(A^TA)^T=A^T(A^T)^T=A^TA$$

Taking the transpose of $A^TA=A$ therefore gives $A^TA=A^T$. Combining with the hypothesis $A^TA=A$ yields

$$A=A^TA=A^T$$

so $A$ is symmetric. Now substitute $A^T=A$ into the hypothesis:

$$A=A^TA=A\cdot A=A^2$$

Hence $A$ is symmetric and $A=A^2$.
