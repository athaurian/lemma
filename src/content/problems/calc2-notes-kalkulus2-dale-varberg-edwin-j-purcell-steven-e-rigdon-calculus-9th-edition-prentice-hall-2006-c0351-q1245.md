---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1245
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 45
question_label: '45'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1245.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 37-48, apply integration by parts twice to evaluate each integral (see Examples 5 and 6).

45. $\int \sin(\ln x)\,dx$

## Hint

Take $u = \sin(\ln x)$, $dv = dx$, then integrate by parts again and solve.

## Solution

With $u = \sin(\ln x)$, $dv = dx$:
$$I = x\sin(\ln x) - \int \cos(\ln x)\,dx.$$
Similarly $\int \cos(\ln x)dx = x\cos(\ln x) + \int \sin(\ln x)dx$, so $I = x\sin(\ln x) - x\cos(\ln x) - I$, hence
$$I = \frac{x}{2}\left(\sin(\ln x) - \cos(\ln x)\right) + C.$$
