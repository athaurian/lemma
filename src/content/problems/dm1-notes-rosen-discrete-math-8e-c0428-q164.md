---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q164"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 37
question_label: "6.3 Exercise 37"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q164.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings contain exactly eight 0s and 10 1s if every 0 must be immediately followed by a 1?

## Hint

Each 0 together with its following 1 forms a block 01; arrange the eight blocks with the two remaining 1s.

## Solution

Each 0 is paired with the 1 that follows it, giving eight blocks $01$ plus the two leftover 1s: 10 objects in a row, of which two are 1s. Hence
$$\binom{10}{2} = \boxed{45}.$$
