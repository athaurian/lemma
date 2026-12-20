---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1146
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1146.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

46. \int_0^1 \frac{e^{2x} - e^{-2x}}{e^{2x} + e^{-2x}}\,dx

## Hint

The integrand is $\tanh 2x$.

## Solution

Since $\frac{e^{2x}-e^{-2x}}{e^{2x}+e^{-2x}} = \tanh 2x$,
$$\int_0^1 \tanh 2x\,dx = \left[\frac{1}{2}\ln(\cosh 2x)\right]_0^1 = \frac{1}{2}\ln(\cosh 2) \approx 0.6625.$$
