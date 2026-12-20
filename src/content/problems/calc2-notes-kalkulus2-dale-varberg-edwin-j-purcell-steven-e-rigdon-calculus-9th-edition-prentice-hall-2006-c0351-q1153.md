---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1153
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 53
question_label: '53'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1153.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

53. \int \frac{dt}{t\sqrt{2t^2 - 9}}

## Hint

Write $\sqrt{2t^2 - 9} = \sqrt{2}\sqrt{t^2 - 9/2}$ and use $\int \frac{du}{u\sqrt{u^2 - a^2}} = \frac{1}{a}\sec^{-1}\frac{u}{a}$.

## Solution

$$\int \frac{dt}{t\sqrt{2t^2-9}} = \frac{1}{\sqrt{2}}\int \frac{dt}{t\sqrt{t^2 - 9/2}} = \frac{1}{\sqrt{2}}\cdot\frac{\sqrt{2}}{3}\sec^{-1}\frac{\sqrt{2}t}{3} = \frac{1}{3}\sec^{-1}\frac{\sqrt{2}t}{3} + C.$$
