---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1210
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1210.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

10. $\int t\sqrt[3]{2t + 7}\,dt$

## Hint

Take $u = t$, $dv = (2t+7)^{1/3}dt$.

## Solution

With $u = t$, $dv = (2t+7)^{1/3}dt$, $v = \frac{3}{8}(2t+7)^{4/3}$:
$$\int t\sqrt[3]{2t+7}\,dt = \frac{3t}{8}(2t+7)^{4/3} - \frac{3}{8}\int (2t+7)^{4/3}dt = \frac{3t}{8}(2t+7)^{4/3} - \frac{9}{112}(2t+7)^{7/3} + C.$$
