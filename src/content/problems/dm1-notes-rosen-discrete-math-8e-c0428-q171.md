---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q171"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 44
question_label: "6.3 Exercise 44"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q171.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

Find a formula for the number of ways to seat $r$ of $n$ people around a circular table, where seatings are considered the same if every person has the same two neighbors without regard to which side these neighbors are sitting on.

## Hint

Start from the $\frac{P(n,r)}{r}$ circular seatings and identify each seating with its mirror image.

## Solution

Circular $r$-seatings number $\frac{P(n,r)}{r}$. For $r \ge 3$ a seating and its mirror image are distinct but have the same two neighbors for everyone, so we divide by 2:
$$\boxed{\frac{n!}{2r\,(n-r)!}}.$$
For $r = 1$ there are $n$ seatings and for $r = 2$ there are $\binom{n}{2}$ (the two rotations and the mirror image all coincide).
