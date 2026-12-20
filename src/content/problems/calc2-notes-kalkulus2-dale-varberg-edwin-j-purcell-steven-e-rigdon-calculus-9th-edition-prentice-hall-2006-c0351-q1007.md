---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1007
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1007.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 387 / book p. 378)
has_diagram: false
---
## Problem

In Problems 1-12, verify that the given equations are identities.

7. $\cosh(x + y) = \cosh x \cosh y + \sinh x \sinh y$

## Hint

Expand the right side in exponentials.

## Solution

The right side is
$$\frac{e^x + e^{-x}}{2}\cdot\frac{e^y + e^{-y}}{2} + \frac{e^x - e^{-x}}{2}\cdot\frac{e^y - e^{-y}}{2}.$$
Adding gives $\frac{2e^{x+y} + 2e^{-(x+y)}}{4} = \cosh(x + y)$.
