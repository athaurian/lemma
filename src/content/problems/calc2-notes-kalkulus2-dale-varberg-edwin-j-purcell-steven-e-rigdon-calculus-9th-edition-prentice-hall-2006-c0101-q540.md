---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q540
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 40
question_label: '40'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q540.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 33-40, apply the Chain Rule more than once to find the indicated derivative.

$$\dfrac{d}{dt}\{\cos^{2}[\cos(\cos t)]\}$$

## Hint

Work from the outside in: square, then $\cos$, then $\cos$, then $\cos t$.

## Solution

Let $v = \cos(\cos t)$, so the function is $\cos^{2} v$. Then

$$\dfrac{d}{dt}\cos^{2} v = 2\cos v\cdot (-\sin v)\cdot \dfrac{dv}{dt}.$$

Next, $v = \cos w$ with $w = \cos t$, so

$$\dfrac{dv}{dt} = -\sin(\cos t)\cdot (-\sin t) = \sin t\sin(\cos t).$$

Therefore

$$\dfrac{d}{dt}\{\cos^{2}[\cos(\cos t)]\} = -2\sin t\sin(\cos t)\sin(\cos(\cos t))\cos(\cos(\cos t)).$$
