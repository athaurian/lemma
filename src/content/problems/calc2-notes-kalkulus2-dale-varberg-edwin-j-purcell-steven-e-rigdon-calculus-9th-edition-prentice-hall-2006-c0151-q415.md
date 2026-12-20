---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q415
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Let $g(x)$ be a function that has two derivatives and satisfies the following properties:

(1) $g(1) = 1$;
(2) $g'(x) > 0$ for all $x \ne 1$;
(3) $g$ is concave down for all $x < 1$ and concave up for all $x > 1$;
(4) $f(x) = g(x^4)$.

Sketch a possible graph of $f(x)$ and justify your answer.

## Hint

Chain rule: $f'(x) = 4x^3g'(x^4)$ and $f''(x) = 12x^2g'(x^4) + 16x^6g''(x^4)$. Use $g' > 0$ to see that $f'$ has the sign of $x$, and $g''$ changing sign at $1$ to locate the interesting behavior at $x = \pm 1$.

## Solution

First note that $f$ is even, since $( -x )^4 = x^4$, and $f(0) = g(0)$, $f(\pm 1) = g(1) = 1$.

$$f'(x) = 4x^3g'(x^4).$$
For $x \ne 0, \pm 1$ we have $g'(x^4) > 0$ by (2), so $f'$ has the sign of $x^3$, i.e. of $x$:
$$f'(x) < 0 \text{ for } x < 0, \qquad f'(x) > 0 \text{ for } x > 0.$$
So $f$ decreases on $(-\infty,0)$ and increases on $(0,\infty)$: the origin is a minimum. Also $g'$ has a minimum at $x=1$ by (3) (it decreases while $g''<0$ and increases while $g''>0$), so in the intended sketch $g'(1) = 0$ and thus $f'(\pm1) = 0$: the curve is momentarily flat at $(\pm1, 1)$.

$$f''(x) = 12x^2g'(x^4) + 16x^6g''(x^4).$$
Since $g''$ changes sign at $x = 1$, the sign of $f''$ changes as $|x|$ passes through $1$: near $|x| = 1$ the second term dominates the change, so the concavity of $f$ flips at $x = \pm 1$. Hence $(\pm1, 1)$ are points of inflection.

Sketch: a curve symmetric about the $y$-axis, with a smooth minimum at $(0, g(0))$, rising to flat inflection points at $(\pm1,1)$, and continuing upward for $|x|>1$, concave up near the origin and in the outer region, with the concavity switching at $\pm1$.

$$\boxed{f \text{ is even, min at } (0, g(0)), \text{ flat inflection points } (\pm1, 1), \text{ increasing on } (0,\infty)}$$
