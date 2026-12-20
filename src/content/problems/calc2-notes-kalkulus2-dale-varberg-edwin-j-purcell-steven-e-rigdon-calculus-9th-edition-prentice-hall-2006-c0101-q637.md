---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q637
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q637.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 139 / book p. 130)"
has_diagram: false
---

## Problem

An object moves along a horizontal coordinate line in such a way that its position at time $t$ is specified by $s = t^3 - 3t^2 - 24t - 6$. Here $s$ is measured in centimeters and $t$ in seconds. When is the object slowing down, that is, when is its *speed* decreasing?

## Hint

Compute $v = s'$ and $a = s''$. The object slows down where $v$ and $a$ have opposite signs.

## Solution

$$v(t) = s'(t) = 3t^2 - 6t - 24 = 3(t - 4)(t + 2), \qquad a(t) = s''(t) = 6t - 6 = 6(t - 1)$$

For $t \ge 0$, $v(t) < 0$ on $(0, 4)$ and $v(t) > 0$ on $(4, \infty)$, while $a(t) < 0$ on $(0, 1)$ and $a(t) > 0$ on $(1, \infty)$.

- On $(0, 1)$: $v < 0$ and $a < 0$ have the same sign, so the speed increases.
- On $(1, 4)$: $v < 0$ and $a > 0$ have opposite signs, so the speed decreases.
- On $(4, \infty)$: $v > 0$ and $a > 0$ have the same sign, so the speed increases.

The object is slowing down for $1 < t < 4$ seconds. At $t = 1$ the acceleration is zero, and at $t = 4$ the velocity is zero.
