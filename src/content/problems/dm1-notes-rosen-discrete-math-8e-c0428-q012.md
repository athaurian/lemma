---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q012"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 12
question_label: "6.1 Exercise 12"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q012.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings are there of length six or less, not counting the empty string?

## Hint

Sum the counts for lengths 1 through 6.

## Solution

For length $k$ there are $2^k$ strings, so the total is
$$\sum_{k=1}^{6} 2^k = 2 + 4 + 8 + 16 + 32 + 64 = \boxed{126}.$$
