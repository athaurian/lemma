---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q48"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q48.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A shelf holds 12 books in a row. How many ways are there to choose five books so that no two adjacent books are chosen? [Hint: Represent the books that are chosen by bars and the books not chosen by stars. Count the number of sequences of five bars and seven stars so that no two bars are adjacent.]

## Hint

Use the hint: arrange seven stars, which create eight gaps, and place the five bars in distinct gaps.

## Solution

Represent chosen books by bars and unchosen books by stars. Seven stars create 8 gaps (before the first star, between stars, and after the last). To keep the five bars nonadjacent, place at most one bar in each gap:

$$\binom{8}{5} = \binom{12 - 5 + 1}{5} = \boxed{56}.$$
