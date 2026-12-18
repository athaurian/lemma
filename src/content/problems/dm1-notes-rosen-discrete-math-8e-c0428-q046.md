---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q046"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 46
question_label: "6.1 Exercise 46"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q046.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many ways are there to seat four of a group of ten people around a circular table where two seatings are considered the same when everyone has the same immediate left and immediate right neighbor?

## Hint

A circular seating of $r$ people out of $n$ is an $r$-permutation divided by $r$ rotations.

## Solution

Arrange 4 of the 10 people in order around the table: $P(10, 4) = 5040$ arrangements. Each seating is counted 4 times, once per rotation, so there are
$$\frac{P(10,4)}{4} = \frac{5040}{4} = \boxed{1260}$$
seatings.
