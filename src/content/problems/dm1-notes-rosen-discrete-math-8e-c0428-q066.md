---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q066"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 66
question_label: "6.1 Exercise 66"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q066.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Use a tree diagram to find the number of bit strings of length four with no three consecutive 0s.

## Hint

Count all 16 strings and subtract those that contain 000.

## Solution

Of the $2^4 = 16$ bit strings of length four, the ones containing three consecutive 0s are $0000$, $0001$, and $1000$. Hence there are $16 - 3 = \boxed{13}$ strings with no three consecutive 0s.
