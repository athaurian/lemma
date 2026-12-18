---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q043"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 43
question_label: "6.1 Exercise 43"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q043.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many 4-element RNA sequences

a) contain the base U?

b) do not contain the sequence CUG?

c) do not contain all four bases A, U, C, and G?

d) contain exactly two of the four bases A, U, C, and G?

## Hint

RNA uses A, C, G, U. Use complements in (a), (b), (c). For (d) choose the two bases and require both to appear.

## Solution

a) $4^4 - 3^4 = 256 - 81 = \boxed{175}$.

b) Sequences containing CUG: block plus free base in two positions, $2 \cdot 4 = 8$, so $256 - 8 = \boxed{248}$.

c) $256 - 4! = 256 - 24 = \boxed{232}$.

d) Choose the two bases ($\binom{4}{2} = 6$ ways) and count sequences using both: $2^4 - 2 = 14$. Total $6 \cdot 14 = \boxed{84}$.
