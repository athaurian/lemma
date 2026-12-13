---
id: dm1-notes-rosen-discrete-math-8e-c0144-q187
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 61
question_label: '61'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q187.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 187)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q186
---

## Problem

61. How many bytes are required to encode $n$ bits of data where $n$ equals

a) 7? $\quad$ b) 17? $\quad$ c) 1001? $\quad$ d) 28,800?

## Hint

Number of bytes $= \lceil n/8 \rceil$: divide by 8 and round up.

## Solution

a) $\lceil 7/8 \rceil = \boxed{1}$. b) $\lceil 17/8 \rceil = \boxed{3}$. c) $\lceil 1001/8 \rceil = \lceil 125.125 \rceil = \boxed{126}$. d) $28800/8 = \boxed{3600}$.
