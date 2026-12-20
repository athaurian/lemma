---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1242
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 42
question_label: '42'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1242.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 37-48, apply integration by parts twice to evaluate each integral (see Examples 5 and 6).

42. $\int e^{4t}\sin t\,dt$

## Hint

Integrate by parts twice and solve for the integral.

## Solution

With $u = e^{4t}$, $dv = \sin t\,dt$:
$$I = -e^{4t}\cos t + 4\int e^{4t}\cos t\,dt.$$
Since $\int e^{4t}\cos t\,dt = e^{4t}\sin t - 4I$, we get $I = -e^{4t}\cos t + 4e^{4t}\sin t - 16I$, so
$$I = \frac{e^{4t}(4\sin t - \cos t)}{17} + C.$$
