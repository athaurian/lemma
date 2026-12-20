---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1135
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 35
question_label: '35'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1135.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

35. $\int \frac{t^2\cos^2(t^3 - 2)}{\sin^2(t^3 - 2)}\,dt$

## Hint

Substitute $u = t^3 - 2$ and use $\frac{\cos^2 u}{\sin^2 u} = \cot^2 u = \csc^2 u - 1$.

## Solution

Let $u = t^3 - 2$, $du = 3t^2dt$:
$$\int \frac{t^2\cos^2(t^3-2)}{\sin^2(t^3-2)}dt = \frac{1}{3}\int \cot^2u\,du = \frac{1}{3}\int(\csc^2u - 1)\,du = -\frac{1}{3}\cot(t^3 - 2) - \frac{t^3 - 2}{3} + C.$$
