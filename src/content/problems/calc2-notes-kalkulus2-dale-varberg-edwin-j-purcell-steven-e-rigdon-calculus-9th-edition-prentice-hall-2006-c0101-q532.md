---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q532
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.5"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps25
question_number: 32
question_label: '32'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q532.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 132 / book p. 123)"
has_diagram: false
---

## Problem

In Problems 29-32, evaluate the indicated derivative.

$$g'\left(\dfrac{1}{2}\right) \text{ if } g(s) = \cos \pi s \sin^{2} \pi s$$

## Hint

Differentiate with the product rule and the Chain Rule, then substitute $s = \dfrac{1}{2}$.

## Solution

By the product rule and the Chain Rule,

$$g'(s) = -\pi\sin \pi s\cdot \sin^{2}\pi s + \cos \pi s\cdot 2\sin \pi s\cos \pi s\cdot \pi.$$

At $s = \dfrac{1}{2}$, $\sin \dfrac{\pi}{2} = 1$ and $\cos \dfrac{\pi}{2} = 0$, so

$$g'\left(\dfrac{1}{2}\right) = -\pi\cdot 1\cdot 1 + 0 = -\pi.$$
