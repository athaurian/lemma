---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q201
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 7
question_label: '7'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q201.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Monotonicity Theorem to find where the given function is increasing and where it is decreasing.

$$h(z) = \frac{z^4}{4} - \frac{4z^3}{6}$$

## Hint

Rewrite $\frac{4z^3}{6}$ as $\frac{2z^3}{3}$ before differentiating; then factor $h'(z)$.

## Solution

First simplify: $h(z) = \frac{z^4}{4} - \frac{2z^3}{3}$. Differentiate:

$$h'(z) = z^3 - 2z^2 = z^2(z - 2).$$

The factor $z^2$ is never negative, so $h'(z)$ has the sign of $z - 2$ (except at $z = 0$, where $h' = 0$).

- For $z < 2$, $h'(z) \le 0$ with equality only at $z = 0$, so $h$ is decreasing on $(-\infty, 2]$.
- For $z > 2$, $h'(z) > 0$, so $h$ is increasing on $[2, \infty)$.
