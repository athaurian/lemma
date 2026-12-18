---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q049"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 49
question_label: "6.1 Exercise 49"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q049.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

In how many ways can a photographer at a wedding arrange six people in a row, including the bride and groom, if

a) the bride must be next to the groom?

b) the bride is not next to the groom?

c) the bride is positioned somewhere to the left of the groom?

## Hint

For (a) treat the couple as one block with two internal orders. For (c) use symmetry.

## Solution

a) Treat the bride and groom as a block: $2 \cdot 5! = \boxed{240}$.

b) $6! - 240 = 720 - 240 = \boxed{480}$.

c) By symmetry, half of all $6!$ arrangements have the bride left of the groom: $\boxed{360}$.
