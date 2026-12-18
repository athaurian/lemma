---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q031"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 31
question_label: "6.1 Exercise 31"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q031.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many license plates can be made using either two or three uppercase English letters followed by either two or three digits?

## Hint

Choose the number of letters and the number of digits independently, then multiply the sums.

## Solution

There are $26^2 + 26^3$ possible letter blocks and $10^2 + 10^3$ possible digit blocks, so the total is
$$(26^2 + 26^3)(10^2 + 10^3) = (676 + 17{,}576)(100 + 1000) = 18{,}252 \cdot 1100 = \boxed{20{,}077{,}200}.$$
