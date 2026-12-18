---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q042"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 42
question_label: "6.1 Exercise 42"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q042.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many 4-element DNA sequences

a) do not contain the base T?

b) contain the sequence ACG?

c) contain all four bases A, T, C, and G?

d) contain exactly three of the four bases A, T, C, and G?

## Hint

DNA uses A, C, G, T. For (b) treat ACG as a block. For (d) choose the three bases and count surjections onto them.

## Solution

a) Three bases available: $3^4 = \boxed{81}$.

b) Treat ACG as a block plus one free base, in two possible positions: $2 \cdot 4 = \boxed{8}$.

c) A permutation of the four bases: $4! = \boxed{24}$.

d) Choose the three bases ($4$ ways), then count length-4 sequences over them in which each appears: $3^4 - 3 \cdot 2^4 + 3 = 36$. Total $4 \cdot 36 = \boxed{144}$.
