---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q046
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 46
question_label: '46'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

Show that for every $a > 0$ the linear approximation $L(x)$ to the function $f(x) = \sqrt{x}$ at $a$ satisfies $f(x) \le L(x)$ for all $x > 0$.

## Hint

$\sqrt{x}$ is concave because $f''(x) < 0$, so its tangent line lies above the graph. A direct algebraic comparison also works.

## Solution

For $f(x) = \sqrt{x}$,

$$L(x) = \sqrt{a} + \frac{1}{2\sqrt{a}}(x - a) = \frac{2a + x - a}{2\sqrt{a}} = \frac{x + a}{2\sqrt{a}}.$$

We must show that $\sqrt{x} \le \frac{x + a}{2\sqrt{a}}$ for $x > 0$. Both sides are positive, and squaring gives

$$x \le \frac{(x + a)^2}{4a} \iff 4ax \le x^2 + 2ax + a^2 \iff 0 \le (x - a)^2,$$

which holds for all $x$, with equality exactly at $x = a$.

Alternatively, $f''(x) = -\frac{1}{4}x^{-3/2} < 0$, so $f$ is concave and its graph lies below every tangent line.
