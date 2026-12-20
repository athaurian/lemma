---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q563
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 63
question_label: '63'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q563.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 133 / book p. 124)"
has_diagram: false
---

## Problem

Find all points on the graph of $y = \sin^2 x$ where the tangent line has slope $1$.

## Hint

The slope is $y' = 2\sin x\cos x = \sin 2x$. Solve $\sin 2x = 1$.

## Solution

Differentiate:

$$y' = 2\sin x\cos x = \sin 2x.$$

Set the slope equal to $1$:

$$\sin 2x = 1 \implies 2x = \frac{\pi}{2} + 2k\pi \implies x = \frac{\pi}{4} + k\pi, \quad k \in \mathbb{Z}.$$

At these points $y = \sin^2\left(\dfrac{\pi}{4} + k\pi\right) = \left(\pm\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{1}{2}$.

Therefore the points are

$$\left(\frac{\pi}{4} + k\pi, \frac{1}{2}\right), \quad k \in \mathbb{Z}.$$
