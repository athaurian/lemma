---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q030"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 30
question_label: "6.1 Exercise 30"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q030.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many license plates can be made using either three uppercase English letters followed by three digits or four uppercase English letters followed by two digits?

## Hint

Count the two disjoint formats separately and add.

## Solution

The first format gives $26^3 \cdot 10^3 = 17{,}576{,}000$ plates and the second gives $26^4 \cdot 10^2 = 45{,}697{,}600$. The total is
$$17{,}576{,}000 + 45{,}697{,}600 = \boxed{63{,}273{,}600}.$$
