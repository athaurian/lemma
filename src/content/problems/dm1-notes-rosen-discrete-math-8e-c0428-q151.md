---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q151"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 24
question_label: "6.3 Exercise 24"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q151.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there for 10 women and six men to stand in a line so that no two men stand next to each other? [Hint: First position the women and then consider possible positions for the men.]

## Hint

Ten women create eleven gaps; choose six gaps for the men.

## Solution

Arrange the 10 women ($10!$), giving 11 gaps. Choose 6 gaps for the men and arrange them ($\binom{11}{6} \cdot 6!$). Total:
$$10! \cdot \binom{11}{6} \cdot 6! = 3{,}628{,}800 \cdot 462 \cdot 720 = \boxed{1{,}207{,}084{,}032{,}000}.$$
