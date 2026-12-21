---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 0
question_label: "TF(e)"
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

(e) The Leontief equation relates the production vector for an economy to the outside demand vector.

## Hint

Write the Leontief equation as $\mathbf{x} - C\mathbf{x} = \mathbf{d}$.

## Solution

True. The Leontief equation is $(I - C)\mathbf{x} = \mathbf{d}$, equivalently $\mathbf{x} - C\mathbf{x} = \mathbf{d}$, where $\mathbf{x}$ is the production vector, $C$ is the consumption matrix and $\mathbf{d}$ is the outside demand vector. It states that the production not consumed internally must equal the outside demand.
