---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1234
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1234.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 1-36, use integration by parts to evaluate each integral.

34. $\int_0^1 t(t - 1)^{12}\,dt$

## Hint

Substitute $u = t - 1$.

## Solution

Let $u = t-1$, so $t = u+1$ and the limits are $-1$ to $0$:
$$\int_0^1 t(t-1)^{12}dt = \int_{-1}^0 (u+1)u^{12}du = \left[\frac{u^{14}}{14} + \frac{u^{13}}{13}\right]_{-1}^0 = -\left(\frac{1}{14} - \frac{1}{13}\right) = \frac{1}{182}.$$
