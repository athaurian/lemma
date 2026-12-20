---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q267
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.2"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps22
question_number: 67
question_label: '67'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q267.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 115 / book p. 106)"
has_diagram: false
---

## Problem

Let
$$f(x) = \begin{cases} mx + b & \text{if } x < 2 \\ x^2 & \text{if } x \ge 2 \end{cases}$$
Determine $m$ and $b$ so that $f$ is differentiable everywhere.

## Hint

For differentiability at $x = 2$, $f$ must be continuous there and the one-sided derivatives must agree.

## Solution

Differentiability at $x = 2$ requires continuity first:
$$\lim_{x \to 2^-} f(x) = 2m + b = f(2) = 4, \qquad \text{so } 2m + b = 4.$$
The one-sided derivatives at $x = 2$ must also agree:
$$f'(2^-) = m, \qquad f'(2^+) = \left.\frac{d}{dx}x^2\right|_{x=2} = 4.$$
Hence $m = 4$, and then $2(4) + b = 4$ gives $b = -4$.

With $m = 4$ and $b = -4$, both pieces equal $4$ at $x = 2$ and both have derivative $4$ there, which makes $f$ differentiable at $2$. Each piece is a polynomial away from $2$, and together they make $f$ differentiable everywhere. The answer is $m = 4$ and $b = -4$.
