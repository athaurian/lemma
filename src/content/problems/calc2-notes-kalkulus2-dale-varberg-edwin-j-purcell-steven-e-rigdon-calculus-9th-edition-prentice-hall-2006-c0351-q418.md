---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q418
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.8'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps68
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q418.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 381 / book p. 372)
has_diagram: false
---

## Problem

In Problems 11-18, approximate each value.

18. $\sin^2(\ln(\cos 0.5555))$

## Hint

Work from the inside out: $\cos 0.5555$, then $\ln$, then $\sin$, then square.

## Solution

Evaluate from the inside out (radians):

$$\cos 0.5555 \approx 0.8498, \qquad \ln(0.8498) \approx -0.1628,$$

$$\sin(-0.1628) \approx -0.1621, \qquad (-0.1621)^2 \approx 0.0263.$$

Therefore $\sin^2(\ln(\cos 0.5555)) \approx 0.0263$.
