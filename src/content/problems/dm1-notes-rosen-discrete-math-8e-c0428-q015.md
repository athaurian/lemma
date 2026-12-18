---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q015"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 15
question_label: "6.1 Exercise 15"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q015.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings are there of lowercase letters of length four or less, not counting the empty string?

## Hint

Sum the counts for lengths 1 through 4.

## Solution

There are $26$ strings of length 1, $26^2$ of length 2, $26^3$ of length 3, and $26^4$ of length 4. The total is
$$26 + 26^2 + 26^3 + 26^4 = 26 + 676 + 17{,}576 + 456{,}976 = \boxed{475{,}254}.$$
