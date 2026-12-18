---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q161"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 34
question_label: "6.3 Exercise 34"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q161.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 459)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings of six lowercase letters from the English alphabet contain

a) the letter $a$?

b) the letters $a$ and $b$?

c) the letters $a$ and $b$ in consecutive positions with $a$ preceding $b$, with all the letters distinct?

d) the letters $a$ and $b$, where $a$ is somewhere to the left of $b$ in the string, with all the letters distinct?

## Hint

Use complements for (a) and (b), inclusion-exclusion for (b), and blocks or symmetry for (c) and (d).

## Solution

a) $26^6 - 25^6 = 308{,}915{,}776 - 244{,}140{,}625 = \boxed{64{,}775{,}151}$

b) $26^6 - 2 \cdot 25^6 + 24^6 = 308{,}915{,}776 - 488{,}281{,}250 + 191{,}102{,}976 = \boxed{11{,}737{,}502}$

c) Treat $ab$ as one block: 5 possible positions for the block, the other four letters are chosen and ordered from the remaining 24: $5 \cdot P(24,4) = 5 \cdot 255{,}024 = \boxed{1{,}275{,}120}$.

d) Among strings of six distinct letters, exactly half have $a$ left of $b$: $P(26,6)/2 = 165{,}765{,}600/2 = \boxed{82{,}882{,}800}$.
