---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 0
question_label: "TF(d)"
language: "en"
topics:
  - "linear-systems"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

(d) If the column sums of the consumption matrix are all less than 1, then the Leontief matrix is invertible.

## Hint

This is exactly the hypothesis of the Leontief invertibility theorem.

## Solution

True. The Leontief matrix is $I - C$. If every column sum of the consumption matrix $C$ is less than 1, then $I - C$ is invertible and its inverse has nonnegative entries.
