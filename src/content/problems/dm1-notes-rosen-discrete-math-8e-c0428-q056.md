---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q056"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 56
question_label: "6.1 Exercise 56"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q056.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

How many different initials can someone have if a person has at least two, but no more than five, different initials? Assume that each initial is one of the 26 uppercase letters of the English language.

## Hint

Sum the counts for strings of length 2 through 5 over a 26-letter alphabet.

## Solution

The number of initials is
$$26^2 + 26^3 + 26^4 + 26^5 = 676 + 17{,}576 + 456{,}976 + 11{,}881{,}376 = \boxed{12{,}356{,}604}.$$
