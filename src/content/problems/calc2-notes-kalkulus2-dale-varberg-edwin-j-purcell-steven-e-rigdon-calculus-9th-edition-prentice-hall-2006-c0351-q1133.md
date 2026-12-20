---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1133
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 33
question_label: '33'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1133.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

33. $\int \frac{t^2\cos(t^3 - 2)}{\sin^2(t^3 - 2)}\,dt$

## Hint

Substitute $u = \sin(t^3 - 2)$.

## Solution

Let $u = \sin(t^3 - 2)$, $du = 3t^2\cos(t^3 - 2)\,dt$:
$$\int \frac{t^2\cos(t^3-2)}{\sin^2(t^3-2)}dt = \frac{1}{3}\int u^{-2}du = -\frac{1}{3\sin(t^3 - 2)} + C.$$
