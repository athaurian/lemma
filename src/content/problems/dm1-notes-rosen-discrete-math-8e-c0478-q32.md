---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q32.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many different strings can be made from the letters in MISSISSIPPI, using all the letters?

## Hint

Count the letters: 1 M, 4 I, 4 S, 2 P. Arrange 11 letters with repeats.

## Solution

MISSISSIPPI has 11 letters: one M, four I's, four S's, and two P's. The number of distinct arrangements is

$$\frac{11!}{1!\,4!\,4!\,2!} = \frac{39916800}{24 \cdot 24 \cdot 2} = \boxed{34650}.$$
