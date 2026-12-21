---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q89.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

50. Assuming that all matrices are $n\times n$ and invertible, solve for $D$.
$$ABC^TDBA^TC=AB^T$$

## Hint

The unknown $D$ sits between $ABC^T$ and $BA^TC$.

## Solution

Write the equation as $(ABC^T)D(BA^TC)=AB^T$. Then
$$D=(ABC^T)^{-1}AB^T(BA^TC)^{-1}=C^{-T}B^{-1}A^{-1}AB^TC^{-1}A^{-T}B^{-1},$$
so
$$D=C^{-T}B^{-1}B^TC^{-1}A^{-T}B^{-1}.$$
