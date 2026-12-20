---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q416
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 50
question_label: '50'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Let $H(x)$ have three continuous derivatives, and be such that $H(1) = H'(1) = H''(1) = 0$, but $H'''(1) \ne 0$. Does $H(x)$ have a local maximum, local minimum, or point of inflection at $x = 1$? Justify your answer.

## Hint

Expand around $x=1$: the first nonzero derivative has odd order. What does an odd-order leading term do to the sign of $H(x) - H(1)$ on the two sides?

## Solution

Near $x = 1$ the Taylor expansion with remainder gives
$$H(x) = H(1) + H'(1)(x-1) + \frac{H''(1)}{2}(x-1)^2 + \frac{H'''(\xi)}{6}(x-1)^3 = \frac{H'''(\xi)}{6}(x-1)^3$$
for $\xi$ between $1$ and $x$. Since $H'''$ is continuous and $H'''(1) \ne 0$, $H'''$ keeps the sign of $H'''(1)$ near $1$.

- If $H'''(1) > 0$, then $H(x) < 0 = H(1)$ just to the left of $1$ and $H(x) > 0$ just to the right: $H$ crosses its horizontal tangent and is increasing through $x=1$.
- If $H'''(1) < 0$, the same argument with signs reversed shows $H$ is decreasing through $x = 1$.

In either case $H(x) - H(1)$ changes sign at $x = 1$, so it is neither a local maximum nor a local minimum. Also $H''$ changes sign at $1$ (since $H'''$ has constant sign nearby), so the concavity changes.

$$\boxed{x = 1 \text{ is a point of inflection (with horizontal tangent), not an extremum}}$$
