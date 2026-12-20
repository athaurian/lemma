---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q536
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q536.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 33-40, apply the Chain Rule more than once to find the indicated derivative.

$$D_u\left[\cos^{4}\left(\dfrac{u + 1}{u - 1}\right)\right]$$

## Hint

The outer function is a fourth power, then comes $\cos$, then the quotient $\dfrac{u + 1}{u - 1}$.

## Solution

With $y = \cos^{4} v$ and $v = \dfrac{u + 1}{u - 1}$,

$$D_u y = 4\cos^{3} v\cdot (-\sin v)\cdot \dfrac{dv}{du}.$$

By the quotient rule,

$$\dfrac{dv}{du} = \dfrac{(u - 1) - (u + 1)}{(u - 1)^{2}} = \dfrac{-2}{(u - 1)^{2}}.$$

Therefore

$$D_u y = 4\cos^{3} v\sin v\cdot \dfrac{2}{(u - 1)^{2}} = \dfrac{8\cos^{3}\left(\dfrac{u + 1}{u - 1}\right)\sin\left(\dfrac{u + 1}{u - 1}\right)}{(u - 1)^{2}}.$$
