---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q24.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute 12 indistinguishable balls into six distinguishable bins?

## Hint

Stars and bars: twelve identical balls into six labeled bins.

## Solution

A distribution is a 6-tuple of nonnegative bin counts summing to 12:

$$\binom{12 + 6 - 1}{6 - 1} = \binom{17}{5} = \boxed{6188}.$$
