---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q082"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 4
question_label: "6.2 Exercise 4"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q082.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

A bowl contains 10 red balls and 10 blue balls. A woman selects balls at random without looking at them.

a) How many balls must she select to be sure of having at least three balls of the same color?

b) How many balls must she select to be sure of having at least three blue balls?

## Hint

For (a) two of each color can be drawn without three of a kind. For (b) all ten red balls could come first.

## Solution

a) With 4 balls she could have 2 red and 2 blue, so $\boxed{5}$ balls guarantee three of one color.

b) She could draw all 10 red balls and 2 blue balls (12 balls) without having three blue ones, so $\boxed{13}$ balls guarantee three blue ones.
