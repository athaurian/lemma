---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q238
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 44
question_label: '44'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 170 / book p. 161)
has_diagram: false
---

## Problem

Suppose that $f''(x) > 0$ and $g''(x) > 0$ for all $x$. What simple additional conditions (if any) are needed to guarantee that

(a) $f(x) + g(x)$ is concave up for all $x$;

(b) $f(x) \cdot g(x)$ is concave up for all $x$;

(c) $f(g(x))$ is concave up for all $x$?

## Hint

Differentiate twice: $(f+g)'' = f''+g''$, $(fg)'' = f''g + 2f'g' + fg''$, and $(f \circ g)'' = f''(g)(g')^2 + f'(g)g''$.

## Solution

We are given $f'' > 0$ and $g'' > 0$ everywhere.

**(a)** $(f + g)'' = f'' + g'' > 0$. No additional condition is needed.

**(b)** $(fg)'' = f''g + 2f'g' + fg''$. The first and last terms are positive if $f > 0$ and $g > 0$, but the middle term $2f'g'$ can be negative. So a sufficient set of additional conditions is $f > 0$, $g > 0$, and $f'g' \ge 0$ (that is, $f'$ and $g'$ have the same sign). These conditions are needed: for example $f(x) = x^2$ and $g(x) = (x - 10)^2$ have $f'' = g'' = 2 > 0$ and $f, g \ge 0$, yet $(fg)'' = 12x^2 - 120x + 200$ is negative at $x = 5$, so $fg$ is not concave up there.

**(c)** $(f \circ g)'' = f''(g(x))\,(g'(x))^2 + f'(g(x))\,g''(x)$. The first term is $\ge 0$ and the second is positive if $f'(g(x)) \ge 0$. So the additional condition is $f' \ge 0$ on the range of $g$ (that is, $f$ increasing). Without it the first term can be outweighed: e.g. $f(u) = u^2$ and $g(x) = -x^2$ is not allowed since $g'' = -2$, but $f(u) = u^2$, $g(x) = x^2$ gives $f(g(x)) = x^4$, which is concave up; changing to $f(u) = (u - 10)^2$ keeps $f'' > 0$ while $(f \circ g)'' = 12x^2 - 40$ becomes negative near $x = 0$. Hence $f' \ge 0$ is genuinely needed.
