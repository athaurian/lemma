---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q140"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 13
question_label: "6.3 Exercise 13"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q140.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

A group contains $n$ men and $n$ women. How many ways are there to arrange these people in a row if the men and women alternate?

## Hint

Choose whether men or women occupy the odd positions, then permute each group.

## Solution

There are 2 choices for which sex occupies the odd positions, $n!$ orders of the men, and $n!$ orders of the women: $\boxed{2(n!)^2}$.
