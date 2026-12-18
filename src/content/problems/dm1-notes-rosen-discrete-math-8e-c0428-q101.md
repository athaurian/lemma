---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q101"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 23
question_label: "6.2 Exercise 23"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
  - "barisan-dan-deret"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q101.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Construct a sequence of 16 positive integers that has no increasing or decreasing subsequence of five terms.

## Hint

Arrange four decreasing blocks of four numbers each, with each block larger than the previous one.

## Solution

Take the sequence
$$\boxed{4, 3, 2, 1,\ 8, 7, 6, 5,\ 12, 11, 10, 9,\ 16, 15, 14, 13}.$$
An increasing subsequence uses at most one term from each block, so it has at most 4 terms. A decreasing subsequence lies within one block, so it also has at most 4 terms. (The check script confirms both lengths.)
