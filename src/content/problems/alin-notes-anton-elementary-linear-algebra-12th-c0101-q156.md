---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $B$ is invertible, then $AB^{-1} = B^{-1}A$ if and only if $AB = BA$.

## Hint

Multiply the equation $AB^{-1} = B^{-1}A$ on both sides by $B$.

## Solution

Suppose first that $AB^{-1} = B^{-1}A$. Multiplying on the left and on the right by $B$ gives
$$B(AB^{-1})B = B(B^{-1}A)B \quad \Longrightarrow \quad BA = AB.$$

Conversely, suppose $AB = BA$. Multiplying on the left and on the right by $B^{-1}$ gives
$$B^{-1}ABB^{-1} = B^{-1}BAB^{-1} \quad \Longrightarrow \quad B^{-1}A = AB^{-1}.$$

Both directions use that $BB^{-1} = B^{-1}B = I$.
