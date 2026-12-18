---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 13
question_label: "13"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q13.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A book publisher has 3000 copies of a discrete mathematics book. How many ways are there to store these books in their three warehouses if the copies of the book are indistinguishable?

## Hint

Distribute identical objects into distinguishable boxes. Only the number of copies in each warehouse matters.

## Solution

The 3000 copies are indistinguishable and the three warehouses are distinguishable, so a storage plan is a triple $(x_1,x_2,x_3)$ of nonnegative integers with

$$x_1 + x_2 + x_3 = 3000.$$

By stars and bars the number of such triples is

$$\binom{3000 + 3 - 1}{3 - 1} = \binom{3002}{2} = \frac{3002 \cdot 3001}{2} = \boxed{4504501}.$$
