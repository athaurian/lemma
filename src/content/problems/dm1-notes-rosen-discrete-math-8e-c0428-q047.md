---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q047"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 47
question_label: "6.1 Exercise 47"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q047.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there to seat six people around a circular table where two seatings are considered the same when everyone has the same two neighbors without regard to whether they are right or left neighbors?

## Hint

Start from the $6!/6$ circular seatings and remove the reflection symmetry.

## Solution

Circular seatings of 6 people: $6!/6 = 120$. Since a seating and its mirror image have the same two neighbors for everyone, each is counted twice, giving $120/2 = \boxed{60}$.
