---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q048
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 2.9
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps29
question_number: 48
question_label: '48'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 156 / book p. 147)
has_diagram: false
---

## Problem

Find a linear approximation to $f(x) = (1 + x)^\alpha$ at $x = 0$, where $\alpha$ is any number. For various values of $\alpha$, plot $f(x)$ and its linear approximation $L(x)$. For what values of $\alpha$ does the linear approximation always overestimate $f(x)$? For what values of $\alpha$ does the linear approximation always underestimate $f(x)$?

## Hint

$f(0) = 1$ and $f'(0) = \alpha$, so $L(x) = 1 + \alpha x$. The sign of $f''(x) = \alpha(\alpha - 1)(1 + x)^{\alpha - 2}$ decides whether $L$ lies above or below $f$.

## Solution

At $a = 0$,

$$f(0) = 1, \qquad f'(x) = \alpha(1 + x)^{\alpha - 1}, \qquad f'(0) = \alpha,$$

so

$$L(x) = 1 + \alpha x.$$

On the interval $x > -1$ where $f$ is defined,

$$f''(x) = \alpha(\alpha - 1)(1 + x)^{\alpha - 2}.$$

Since $(1 + x)^{\alpha - 2} > 0$, the sign of $f''$ is the sign of $\alpha(\alpha - 1)$.

- If $0 < \alpha < 1$, then $\alpha(\alpha - 1) < 0$, so $f$ is concave and $L$ always overestimates $f$, that is $L(x) \ge f(x)$ for $x > -1$.
- If $\alpha < 0$ or $\alpha > 1$, then $\alpha(\alpha - 1) > 0$, so $f$ is convex and $L$ always underestimates $f$, that is $L(x) \le f(x)$ for $x > -1$.
- If $\alpha = 0$ or $\alpha = 1$, then $f$ is linear and $L(x) = f(x)$ exactly.

The plots for several $\alpha$ show these cases: for example $\alpha = \frac{1}{2}$ gives $L(x) = 1 + \frac{x}{2}$ above $\sqrt{1 + x}$, while $\alpha = 2$ gives $L(x) = 1 + 2x$ below $(1 + x)^2$.
