---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q051"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 51
question_label: "6.1 Exercise 51"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q051.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length 10 either begin with three 0s or end with two 0s?

## Hint

Inclusion-exclusion again.

## Solution

Strings beginning with 000: $2^7 = 128$. Strings ending with 00: $2^8 = 256$. Strings with both: $2^5 = 32$. Hence
$$128 + 256 - 32 = \boxed{352}.$$
