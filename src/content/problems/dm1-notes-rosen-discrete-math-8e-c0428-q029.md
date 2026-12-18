---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q029"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 29
question_label: "6.1 Exercise 29"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q029.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many license plates can be made using either two uppercase English letters followed by four digits or two digits followed by four uppercase English letters?

## Hint

Count the two disjoint formats separately and add.

## Solution

The first format gives $26^2 \cdot 10^4 = 6{,}760{,}000$ plates and the second gives $10^2 \cdot 26^4 = 45{,}697{,}600$. The total is
$$6{,}760{,}000 + 45{,}697{,}600 = \boxed{52{,}457{,}600}.$$
