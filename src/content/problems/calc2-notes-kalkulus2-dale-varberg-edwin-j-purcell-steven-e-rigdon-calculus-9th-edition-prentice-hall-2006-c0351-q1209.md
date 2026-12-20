---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1209
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1209.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

9. $\int t\sqrt{t + 1}\,dt$

## Hint

Take $u = t$, $dv = \sqrt{t+1}\,dt$.

## Solution

With $u = t$, $dv = (t+1)^{1/2}dt$, $v = \frac{2}{3}(t+1)^{3/2}$:
$$\int t\sqrt{t+1}\,dt = \frac{2t}{3}(t+1)^{3/2} - \frac{2}{3}\int (t+1)^{3/2}dt = \frac{2t}{3}(t+1)^{3/2} - \frac{4}{15}(t+1)^{5/2} + C.$$
