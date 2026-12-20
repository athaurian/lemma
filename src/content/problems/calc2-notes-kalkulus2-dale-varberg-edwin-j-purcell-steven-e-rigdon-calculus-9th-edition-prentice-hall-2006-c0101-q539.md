---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q539
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 39
question_label: '39'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q539.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 33-40, apply the Chain Rule more than once to find the indicated derivative.

$$\dfrac{d}{dx}\{\sin[\cos(\sin 2x)]\}$$

## Hint

Work from the outside in: $\sin$, then $\cos$, then $\sin$, then $2x$.

## Solution

Apply the Chain Rule successively:

$$\dfrac{d}{dx}\sin[\cos(\sin 2x)] = \cos[\cos(\sin 2x)]\cdot \dfrac{d}{dx}\cos(\sin 2x).$$

Next,

$$\dfrac{d}{dx}\cos(\sin 2x) = -\sin(\sin 2x)\cdot \cos(2x)\cdot 2.$$

Combining the two steps,

$$\dfrac{d}{dx}\{\sin[\cos(\sin 2x)]\} = -2\cos(2x)\sin(\sin 2x)\cos[\cos(\sin 2x)].$$
