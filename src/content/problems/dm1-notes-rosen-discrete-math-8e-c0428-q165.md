---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q165"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 38
question_label: "6.3 Exercise 38"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q165.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings contain exactly five 0s and 14 1s if every 0 must be immediately followed by two 1s?

## Hint

Each 0 with its two following 1s is a block 011; arrange the five blocks with the four remaining 1s.

## Solution

Each 0 is paired with the two 1s that follow it, giving five blocks $011$ plus the four leftover 1s: 9 objects, of which four are 1s. Hence
$$\binom{9}{4} = \boxed{126}.$$
