---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q841
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-sample
question_number: 41
question_label: '41'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q841.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 390 / book p. 381)
has_diagram: false
---
## Problem

Find the equation of the tangent line to $y = (\cos x)^{\sin x}$ at $(0,1)$.

## Hint

Use logarithmic differentiation to find $y'(0)$.

## Solution

Let $y = (\cos x)^{\sin x}$, so $\ln y = \sin x\ln\cos x$. Differentiating,
$$\frac{y'}{y} = \cos x\ln\cos x + \sin x\cdot\frac{-\sin x}{\cos x}.$$
At $x = 0$: $\ln y = 0$ so $y = 1$, and $y'/y = 1\cdot 0 - 0 = 0$, hence $y'(0) = 0$. The tangent line at $(0,1)$ is horizontal:
$$y = 1.$$
