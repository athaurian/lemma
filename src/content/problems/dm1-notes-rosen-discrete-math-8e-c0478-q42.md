---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q42"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 42
question_label: "42"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q42.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to travel in $xyzw$ space from the origin $(0,0,0,0)$ to the point $(4,3,5,4)$ by taking steps one unit in the positive $x$, positive $y$, positive $z$, or positive $w$ direction?

## Hint

Every path is a sequence of 4 $x$-steps, 3 $y$-steps, 5 $z$-steps, and 4 $w$-steps.

## Solution

A path consists of $4+3+5+4 = 16$ steps with the four step types repeated 4, 3, 5, and 4 times. The number of step sequences is

$$\frac{16!}{4!\,3!\,5!\,4!} = \boxed{50450400}.$$
