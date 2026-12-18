---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q018"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 18
question_label: "6.1 Exercise 18"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q018.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many 5-element DNA sequences

a) end with A?

b) start with T and end with G?

c) contain only A and T?

d) do not contain C?

## Hint

DNA has the four bases A, C, G, T. Fix the constrained positions and multiply four choices for each free one, or the appropriate number of choices when the alphabet is restricted.

## Solution

a) The last base is fixed as A, so the first four are free: $4^4 = \boxed{256}$.

b) The first base is T and the last is G, so the middle three are free: $4^3 = \boxed{64}$.

c) Each of the five positions is A or T: $2^5 = \boxed{32}$.

d) Each position is one of A, G, T: $3^5 = \boxed{243}$.
