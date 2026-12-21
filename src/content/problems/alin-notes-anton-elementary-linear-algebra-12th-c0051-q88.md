---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q88.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

49. Assuming that all matrices are $n\times n$ and invertible, solve for $D$.
$$C^TB^{-1}A^2BAC^{-1}DA^{-2}B^TC^{-2}=C^T$$

## Hint

Isolate $D$ by multiplying on the left by the inverse of everything before it and on the right by the inverse of everything after it, then cancel.

## Solution

Write the equation as $LDR=C^T$ with $L=C^TB^{-1}A^2BAC^{-1}$ and $R=A^{-2}B^TC^{-2}$. Then $D=L^{-1}C^TR^{-1}$, where
$$L^{-1}=CA^{-1}B^{-1}A^{-2}BC^{-T},\qquad R^{-1}=C^2B^{-T}A^2.$$
Multiplying and cancelling $C^{-T}C^T$,
$$D=CA^{-1}B^{-1}A^{-2}BC^2B^{-T}A^2.$$
