---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q067"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 67
question_label: "6.1 Exercise 67"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q067.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there to arrange the letters a, b, c, and d such that a is not followed immediately by b?

## Hint

Subtract the arrangements containing the block ab from all 4! arrangements.

## Solution

There are $4! = 24$ arrangements. Those in which a is immediately followed by b are the arrangements of the block ab together with c and d: $3! = 6$. Hence $24 - 6 = \boxed{18}$ arrangements.
