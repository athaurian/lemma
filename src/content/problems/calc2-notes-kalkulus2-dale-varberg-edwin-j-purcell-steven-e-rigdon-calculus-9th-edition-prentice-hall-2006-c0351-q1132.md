---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1132
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.1'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps71
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1132.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 395 / book p. 386)
has_diagram: false
---
## Problem

In Problems 1-54, perform the indicated integrations.

32. $\int \frac{(6t - 1)\sin\sqrt{3t^2 - t - 1}}{\sqrt{3t^2 - t - 1}}\,dt$

## Hint

Substitute $u = \sqrt{3t^2 - t - 1}$; then $du = \frac{6t - 1}{2\sqrt{3t^2 - t - 1}}dt$.

## Solution

Let $u = \sqrt{3t^2 - t - 1}$. Then $2\,du = \frac{6t-1}{\sqrt{3t^2-t-1}}dt$, so
$$\int \frac{(6t-1)\sin\sqrt{3t^2-t-1}}{\sqrt{3t^2-t-1}}dt = 2\int \sin u\,du = -2\cos\sqrt{3t^2 - t - 1} + C.$$
