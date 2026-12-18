---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q014"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 14
question_label: "6.1 Exercise 14"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q014.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 440)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length $n$, where $n$ is a positive integer, start and end with 1s?

## Hint

Fix the first and last bits and count the free positions in the middle.

## Solution

For $n \ge 2$ the first and last bits are fixed as 1 and the remaining $n-2$ bits are free, giving $2^{n-2}$ strings. For $n = 1$ the only string is $1$, which both starts and ends with 1, so there is $1$ string. Thus the count is $\boxed{2^{n-2}}$ for $n \ge 2$ (and $1$ when $n = 1$).
