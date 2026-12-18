---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q025"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 25
question_label: "6.1 Exercise 25"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q025.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings of three decimal digits

a) do not contain the same digit three times?

b) begin with an odd digit?

c) have exactly two digits that are 4s?

## Hint

There are 1000 strings of three decimal digits, leading zeros allowed. Count the complement in part (a).

## Solution

a) $1000 - 10 = \boxed{990}$ (subtract the 10 strings aaa).

b) The first digit is one of $1, 3, 5, 7, 9$ and the other two are arbitrary: $5 \cdot 10^2 = \boxed{500}$.

c) Choose which of the three positions is not a 4 ($3$ ways) and fill it with one of the other $9$ digits: $\boxed{27}$.
