---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 0
question_label: "TF(g)"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

(g) The inverse transformation for a reflection about the origin in $R^2$ is a reflection about the origin.

## Hint

Reflection about the origin is multiplication by $-I$.

## Solution

True. Reflection about the origin is $\mathbf{x} \mapsto -\mathbf{x}$, that is, multiplication by $-I$. Since $(-I)(-I) = I$, the transformation is its own inverse, so the inverse is again the reflection about the origin.
