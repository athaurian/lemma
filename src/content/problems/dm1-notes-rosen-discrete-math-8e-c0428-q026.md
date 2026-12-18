---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q026"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 26
question_label: "6.1 Exercise 26"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q026.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings of four decimal digits

a) do not contain the same digit twice?

b) end with an even digit?

c) have exactly three digits that are 9s?

## Hint

There are $10^4$ strings of four decimal digits. Interpret part (a) as having no repeated digit.

## Solution

a) No digit may repeat: $10 \cdot 9 \cdot 8 \cdot 7 = \boxed{5040}$.

b) The last digit is one of $0, 2, 4, 6, 8$ and the first three are arbitrary: $10^3 \cdot 5 = \boxed{5000}$.

c) Choose the position of the digit that is not a 9 ($4$ ways) and choose that digit ($9$ ways): $\boxed{36}$.
