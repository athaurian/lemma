---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q203
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q203.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$H(t) = \sin t, \quad 0 \le t \le 2\pi$$

## Hint

$H'(t) = \cos t$; the sign of cosine on $[0, 2\pi]$ is positive on the first and fourth quadrants and negative on the second and third.

## Solution

Differentiate:

$$H'(t) = \cos t.$$

On $[0, 2\pi]$: $\cos t > 0$ for $t \in [0, \tfrac{\pi}{2}) \cup (\tfrac{3\pi}{2}, 2\pi]$ and $\cos t < 0$ for $t \in (\tfrac{\pi}{2}, \tfrac{3\pi}{2})$.

Therefore $H$ is increasing on $[0, \tfrac{\pi}{2}]$ and on $[\tfrac{3\pi}{2}, 2\pi]$, and decreasing on $[\tfrac{\pi}{2}, \tfrac{3\pi}{2}]$.
