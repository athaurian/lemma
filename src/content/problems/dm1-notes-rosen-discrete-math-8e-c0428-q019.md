---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q019"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 19
question_label: "6.1 Exercise 19"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q019.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many 6-element RNA sequences

a) do not contain U?

b) end with GU?

c) start with C?

d) contain only A or U?

## Hint

RNA has the four bases A, C, G, U. Treat each constraint position by position.

## Solution

a) Each position is one of A, C, G: $3^6 = \boxed{729}$.

b) The last two bases are fixed as G, U, so the first four are free: $4^4 = \boxed{256}$.

c) The first base is fixed as C, so the other five are free: $4^5 = \boxed{1{,}024}$.

d) Each position is A or U: $2^6 = \boxed{64}$.
