---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q150"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 23
question_label: "6.3 Exercise 23"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q150.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there for eight men and five women to stand in a line so that no two women stand next to each other? [Hint: First position the men and then consider possible positions for the women.]

## Hint

The eight men create nine gaps (including the ends); choose five gaps for the women.

## Solution

Arrange the 8 men ($8!$ ways), which creates 9 gaps. Choose 5 of the 9 gaps for the women and arrange them ($\binom{9}{5} \cdot 5!$). Total:
$$8! \cdot \binom{9}{5} \cdot 5! = 40{,}320 \cdot 126 \cdot 120 = \boxed{609{,}638{,}400}.$$
