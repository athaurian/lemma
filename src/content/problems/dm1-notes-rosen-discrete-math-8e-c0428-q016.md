---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q016"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 16
question_label: "6.1 Exercise 16"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q016.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings are there of four lowercase letters that have the letter x in them?

## Hint

Count all four-letter strings and subtract those with no x.

## Solution

There are $26^4$ strings of four lowercase letters in total and $25^4$ that contain no x, so the number containing x is
$$26^4 - 25^4 = 456{,}976 - 390{,}625 = \boxed{66{,}351}.$$
