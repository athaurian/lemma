---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q14.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many solutions are there to the equation

$$x_1 + x_2 + x_3 + x_4 = 17,$$

where $x_1$, $x_2$, $x_3$, and $x_4$ are nonnegative integers?

## Hint

This is a direct stars-and-bars count: 17 identical units into 4 distinguishable variables.

## Solution

Each solution is a way to distribute 17 identical units among 4 variables, so

$$\binom{17 + 4 - 1}{4 - 1} = \binom{20}{3} = \boxed{1140}.$$

There are $1140$ solutions.
