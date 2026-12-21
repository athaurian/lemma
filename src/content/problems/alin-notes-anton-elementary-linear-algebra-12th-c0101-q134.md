---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q134"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.11 (Leontief Input-Output Models)"
paper_slug: "alin-anton-12e-es111"
question_number: 0
question_label: "TF(c)"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

(c) The rows of a consumption matrix represent the outputs in a sector of an economy.

## Hint

Look at what the entry $c_{ij}$ measures: the input from sector $i$ needed by sector $j$.

## Solution

False. The entries of a consumption matrix measure inputs: $c_{ij}$ is the dollar value of sector $i$'s output that sector $j$ needs to produce one dollar of output. A column of $C$ describes the inputs required by one sector, and a row records the inputs required of one sector by the others, not the outputs produced in a sector.
