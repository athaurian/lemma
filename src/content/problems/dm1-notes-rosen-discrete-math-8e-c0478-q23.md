---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q23"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q23.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute six indistinguishable balls into nine distinguishable bins?

## Hint

Stars and bars: six identical balls into nine labeled bins.

## Solution

A distribution is a 9-tuple of nonnegative bin counts summing to 6:

$$\binom{6 + 9 - 1}{9 - 1} = \binom{14}{8} = \boxed{3003}.$$
