---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q442
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q442.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 39-54, find $dy/dx$.

42. $y = -\ln(\csc x+\cot x)$

## Hint

Chain rule with the minus sign, then simplify using $\csc^2 x - \cot^2 x = 1$.

## Solution

Let $u = \csc x+\cot x$. Then $u' = -\csc x\cot x-\csc^2 x = -\csc x(\cot x+\csc x) = -\csc x\,u$. With the minus sign in front,

$$\frac{dy}{dx} = -\frac{u'}{u} = -\frac{-\csc x\,u}{u} = \csc x.$$
