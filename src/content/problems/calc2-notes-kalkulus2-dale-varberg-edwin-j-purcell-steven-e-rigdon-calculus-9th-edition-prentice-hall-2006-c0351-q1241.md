---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1241
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 7.2'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps72
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1241.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 400 / book p. 391)
has_diagram: false
---
## Problem

In Problems 37-48, apply integration by parts twice to evaluate each integral (see Examples 5 and 6).

41. $\int e^t\cos t\,dt$

## Hint

Integrate by parts twice and solve for the integral.

## Solution

With $u = e^t$, $dv = \cos t\,dt$:
$$\int e^t\cos t\,dt = e^t\sin t - \int e^t\sin t\,dt.$$
Integrating by parts again in the last integral gives $\int e^t\sin t\,dt = -e^t\cos t + \int e^t\cos t\,dt$, hence
$$I = e^t\sin t + e^t\cos t - I \implies I = \frac{e^t(\cos t + \sin t)}{2} + C.$$
