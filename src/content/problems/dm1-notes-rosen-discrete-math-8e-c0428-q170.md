---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q170"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 43
question_label: "6.3 Exercise 43"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q170.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

Find a formula for the number of circular $r$-permutations of $n$ people.

## Hint

Take $P(n,r)$ linear arrangements and identify the $r$ rotations of each seating.

## Solution

Choose and order $r$ of the $n$ people ($P(n,r)$ ways) and divide by the $r$ rotations that give the same seating:
$$\frac{P(n,r)}{r} = \boxed{\frac{n!}{r\,(n-r)!}}.$$
