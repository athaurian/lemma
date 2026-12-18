---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q040"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 40
question_label: "6.1 Exercise 40"
points: null
language: "en"
topics:
  - "counting-rules"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q040.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many subsets of a set with 100 elements have more than one element?

## Hint

Subtract the subsets with 0 or 1 element from all subsets.

## Solution

A set with 100 elements has $2^{100}$ subsets. Of these, $1$ is empty and $100$ have exactly one element, so the number with more than one element is
$$2^{100} - 1 - 100 = \boxed{2^{100} - 101}.$$
