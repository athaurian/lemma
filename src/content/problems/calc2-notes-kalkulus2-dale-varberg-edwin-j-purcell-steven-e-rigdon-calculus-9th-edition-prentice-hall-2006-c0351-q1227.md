---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1227
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1227.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

27. $\int \frac{t^7}{(7 - 3t^4)^{3/2}}\,dt$

## Hint

Substitute $u = 7 - 3t^4$; then $t^7dt = t^4\cdot t^3dt = \frac{7-u}{3}\cdot\left(-\frac{du}{12}\right)$.

## Solution

Let $u = 7-3t^4$, so $t^4 = (7-u)/3$ and $t^3dt = -du/12$:
$$\int \frac{t^7}{(7-3t^4)^{3/2}}dt = -\frac{1}{36}\int (7-u)u^{-3/2}du = -\frac{1}{36}\left(-14u^{-1/2} - 2u^{1/2}\right) + C = \frac{7+u}{18\sqrt{u}} + C.$$
Thus the answer is $\frac{14 - 3t^4}{18\sqrt{7 - 3t^4}} + C$.
