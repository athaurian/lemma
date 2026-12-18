---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q17"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q17.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many strings of 10 ternary digits (0, 1, or 2) are there that contain exactly two 0s, three 1s, and five 2s?

## Hint

Arrange 10 symbols in which three groups of identical symbols repeat. This is a multinomial count.

## Solution

A string is an arrangement of 10 positions filled by two 0s, three 1s, and five 2s. The number of arrangements is the multinomial coefficient

$$\frac{10!}{2!\,3!\,5!} = \frac{3628800}{2 \cdot 6 \cdot 120} = \boxed{2520}.$$
