---
id: dm1-notes-rosen-discrete-math-8e-c0194-q03
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 3
question_label: '2.4 #3'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q03.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q04
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q04
---

## Problem

What are the terms $a_0$, $a_1$, $a_2$, and $a_3$ of the sequence $\{a_n\}$, where $a_n$ equals

a) $2n + 1$?

b) $(n + 1)^{n+1}$?

c) $\lfloor n/2 \rfloor$?

d) $\lfloor n/2 \rfloor + \lceil n/2 \rceil$?

## Hint

Evaluate each formula at $n = 0, 1, 2, 3$. Recall that $\lfloor \cdot \rfloor$ rounds down and $\lceil \cdot \rceil$ rounds up.

## Solution

a) $2n + 1$ gives $\boxed{1, 3, 5, 7}$.

b) $(n + 1)^{n+1}$ gives $1^1, 2^2, 3^3, 4^4$, that is, $\boxed{1, 4, 27, 256}$.

c) $\lfloor n/2 \rfloor$ gives $\boxed{0, 0, 1, 1}$.

d) $\lfloor n/2 \rfloor + \lceil n/2 \rceil$ gives $\boxed{0, 1, 2, 3}$ (each equals $n$).
