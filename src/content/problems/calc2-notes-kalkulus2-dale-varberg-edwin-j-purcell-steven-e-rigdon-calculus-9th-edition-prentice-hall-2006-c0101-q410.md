---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q410
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.4"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps24
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q410.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 126 / book p. 117)"
has_diagram: false
---

## Problem

In Problems 1-18, find $D_x y$.

$$y = \frac{\sin x + \cos x}{\tan x}$$

## Hint

Since $\tan x = \dfrac{\sin x}{\cos x}$, rewrite $y = \dfrac{\sin x\cos x + \cos^2 x}{\sin x}$ and apply the Quotient Rule.

## Solution

$$y = \frac{(\sin x + \cos x)\cos x}{\sin x} = \frac{\sin x\cos x + \cos^2 x}{\sin x}.$$

With $u = \sin x\cos x + \cos^2 x$ and $v = \sin x$,

$$u' = \cos^2 x - \sin^2 x - 2\sin x\cos x, \qquad v' = \cos x.$$

By the Quotient Rule,

$$D_x y = \frac{u'v - uv'}{v^2} = \frac{(\cos^2 x - \sin^2 x - 2\sin x\cos x)\sin x - (\sin x\cos x + \cos^2 x)\cos x}{\sin^2 x}.$$

Expanding the numerator and cancelling $\sin x\cos^2 x$,

$$D_x y = \frac{-\sin^3 x - 2\sin^2 x\cos x - \cos^3 x}{\sin^2 x} = -\sin x - 2\cos x - \frac{\cos^3 x}{\sin^2 x}.$$
