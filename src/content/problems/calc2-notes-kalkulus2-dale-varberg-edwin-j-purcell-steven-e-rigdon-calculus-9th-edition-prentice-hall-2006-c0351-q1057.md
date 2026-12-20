---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1057
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 57
question_label: '57'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1057.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

57. Demonstrate that for every real number $r$:
(a) $(\sinh x + \cosh x)^r = \sinh rx + \cosh rx$
(b) $(\cosh x - \sinh x)^r = \cosh rx - \sinh rx$
(c) $(\cos x + i\sin x)^r = \cos rx + i\sin rx$
(d) $(\cos x - i\sin x)^r = \cos rx - i\sin rx$

## Hint

Use $\sinh x + \cosh x = e^x$, $\cosh x - \sinh x = e^{-x}$, and $\cos x \pm i\sin x = e^{\pm ix}$.

## Solution

(a) Since $\sinh x + \cosh x = e^x$, $(\sinh x + \cosh x)^r = (e^x)^r = e^{rx} = \sinh rx + \cosh rx$.

(b) Since $\cosh x - \sinh x = e^{-x}$, $(\cosh x - \sinh x)^r = (e^{-x})^r = e^{-rx} = \cosh rx - \sinh rx$.

(c) Since $\cos x + i\sin x = e^{ix}$, $(\cos x + i\sin x)^r = (e^{ix})^r = e^{irx} = \cos rx + i\sin rx$.

(d) Since $\cos x - i\sin x = e^{-ix}$, $(\cos x - i\sin x)^r = e^{-irx} = \cos rx - i\sin rx$.
