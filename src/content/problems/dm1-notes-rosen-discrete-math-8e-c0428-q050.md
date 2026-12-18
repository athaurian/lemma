---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q050"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 50
question_label: "6.1 Exercise 50"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q050.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length seven either begin with two 0s or end with three 1s?

## Hint

Use inclusion-exclusion: count each property, then subtract the strings with both.

## Solution

Strings beginning with 00: $2^5 = 32$. Strings ending with 111: $2^4 = 16$. Strings with both: $2^2 = 4$. Hence
$$32 + 16 - 4 = \boxed{44}.$$
