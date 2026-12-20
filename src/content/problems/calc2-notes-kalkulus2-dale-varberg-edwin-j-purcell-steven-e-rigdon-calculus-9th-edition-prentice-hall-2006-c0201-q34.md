---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q34"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 34
question_label: "3.7 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the equation $x = x - \frac{f(x)}{f'(x)}$ and suppose that $f'(x) \neq 0$ in an interval $[a, b]$.

(a) Show that if $r$ is in $[a, b]$ then $r$ is a root of the equation $x = x - \frac{f(x)}{f'(x)}$ if and only if $f(r) = 0$.

(b) Show that Newton's Method is a special case of the Fixed-Point Algorithm, in which $g'(r) = 0$.

## Hint

For (a) move everything to one side and use $f'(r) \neq 0$. For (b) set $g(x) = x - f(x)/f'(x)$ and differentiate.

## Solution

**(a)** Let $r \in [a,b]$. Then
$$r = r - \frac{f(r)}{f'(r)} \iff \frac{f(r)}{f'(r)} = 0 \iff f(r) = 0,$$
because $f'(r) \neq 0$ on $[a,b]$ allows us to multiply through by $f'(r)$. Hence the fixed points of $x \mapsto x - f(x)/f'(x)$ are exactly the roots of $f$.

**(b)** Newton's Method is the iteration $x_{n+1} = g(x_n)$ with
$$g(x) = x - \frac{f(x)}{f'(x)},$$
which is precisely the Fixed-Point Algorithm for this $g$. Differentiating (with $f$ twice differentiable),
$$g'(x) = 1 - \frac{(f'(x))^2 - f(x)f''(x)}{(f'(x))^2} = \frac{f(x)f''(x)}{(f'(x))^2}.$$
At a root $r$ (where $f(r) = 0$ and $f'(r) \neq 0$),
$$g'(r) = \frac{f(r)f''(r)}{(f'(r))^2} = 0.$$
Thus Newton's Method is a fixed-point iteration whose iteration function has zero derivative at the root, which is exactly the condition that produces quadratic convergence.
