---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q204
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q204.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$R(\theta) = \cos^2 \theta, \quad 0 \le \theta \le 2\pi$$

## Hint

Differentiate with the chain rule and use $2\sin\theta\cos\theta = \sin 2\theta$ to read off the sign.

## Solution

By the chain rule,

$$R'(\theta) = -2\cos\theta\sin\theta = -\sin 2\theta.$$

On $[0, 2\pi]$ the sign of $-\sin 2\theta$ is:

- $\theta \in (0, \tfrac{\pi}{2})$: $\sin 2\theta > 0$, so $R' < 0$ (decreasing).
- $\theta \in (\tfrac{\pi}{2}, \pi)$: $\sin 2\theta < 0$, so $R' > 0$ (increasing).
- $\theta \in (\pi, \tfrac{3\pi}{2})$: $\sin 2\theta > 0$, so $R' < 0$ (decreasing).
- $\theta \in (\tfrac{3\pi}{2}, 2\pi)$: $\sin 2\theta < 0$, so $R' > 0$ (increasing).
