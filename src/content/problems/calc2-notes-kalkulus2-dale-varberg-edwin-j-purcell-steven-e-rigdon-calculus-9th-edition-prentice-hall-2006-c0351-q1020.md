---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1020
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1020.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 387 / book p. 378)
has_diagram: false
---
## Problem

In Problems 13-36, find $D_x y$.

20. $y = \ln(\coth x)$

## Hint

Use $D_x \ln u = u'/u$ and $D_x \coth x = -\operatorname{csch}^2 x$.

## Solution

$$y' = \frac{1}{\coth x}\cdot(-\operatorname{csch}^2 x) = -\frac{\sinh x}{\cosh x}\cdot\frac{1}{\sinh^2 x} = -\frac{1}{\sinh x \cosh x}.$$
