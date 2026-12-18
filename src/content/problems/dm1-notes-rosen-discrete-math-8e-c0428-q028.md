---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q028"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 28
question_label: "6.1 Exercise 28"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q028.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many license plates can be made using either three digits followed by three uppercase English letters or three uppercase English letters followed by three digits?

## Hint

Count each of the two disjoint formats and add.

## Solution

Each format has $10^3 \cdot 26^3 = 17{,}576{,}000$ plates. The formats are disjoint, so the total is
$$2 \cdot 10^3 \cdot 26^3 = \boxed{35{,}152{,}000}.$$
