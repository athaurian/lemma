---
id: dm1-notes-rosen-discrete-math-8e-c0144-q186
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 60
question_label: '60'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q186.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q187
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q187
---

## Problem

60. How many bytes are required to encode $n$ bits of data where $n$ equals

a) 4? $\quad$ b) 10? $\quad$ c) 500? $\quad$ d) 3000?

## Hint

A byte holds 8 bits, so the number of bytes is $\lceil n/8 \rceil$: round $n/8$ up to cover the leftover bits.

## Solution

A byte is 8 bits, so the number of bytes is $\lceil n/8 \rceil$.

a) $\lceil 4/8 \rceil = \boxed{1}$.

b) $\lceil 10/8 \rceil = \boxed{2}$.

c) $\lceil 500/8 \rceil = \lceil 62.5 \rceil = \boxed{63}$.

d) $\lceil 3000/8 \rceil = \boxed{375}$.
