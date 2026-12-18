---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q41"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q41.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to travel in $xyz$ space from the origin $(0,0,0)$ to the point $(4,3,5)$ by taking steps one unit in the positive $x$ direction, one unit in the positive $y$ direction, or one unit in the positive $z$ direction? (Moving in the negative $x$, $y$, or $z$ direction is prohibited, so that no backtracking is allowed.)

## Hint

Every path is a sequence of 4 $x$-steps, 3 $y$-steps, and 5 $z$-steps.

## Solution

A path consists of $4+3+5 = 12$ steps, of which 4 are in $x$, 3 in $y$, and 5 in $z$. The number of step sequences is

$$\frac{12!}{4!\,3!\,5!} = \boxed{27720}.$$
