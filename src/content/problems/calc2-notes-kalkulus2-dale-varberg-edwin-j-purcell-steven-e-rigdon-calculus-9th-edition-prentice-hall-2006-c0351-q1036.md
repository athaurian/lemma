---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1036
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1036.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 387 / book p. 378)
has_diagram: false
---
## Problem

In Problems 13-36, find $D_x y$.

36. $y = \coth^{-1}(\tanh x)$

## Hint

Use both $D_x \coth^{-1} u = u'/(1 - u^2)$ and $D_x \tanh x = \operatorname{sech}^2 x$, then $1 - \tanh^2 x = \operatorname{sech}^2 x$.

## Solution

$$y' = \frac{\operatorname{sech}^2 x}{1 - \tanh^2 x} = \frac{\operatorname{sech}^2 x}{\operatorname{sech}^2 x} = 1.$$
