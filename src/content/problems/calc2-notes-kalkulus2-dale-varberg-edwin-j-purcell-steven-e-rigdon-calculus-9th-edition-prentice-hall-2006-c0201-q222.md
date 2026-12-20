---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 45
question_label: "Sample Test 45"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 221)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each of the following functions, decide whether the Mean Value Theorem applies on the indicated interval $I$. If so, find all possible values of $c$; if not, tell why. Make a sketch.

(a) $f(x) = \frac{x^3}{3}$; $I = [-3, 3]$

(b) $F(x) = x^{3/5} + 1$; $I = [-1, 1]$

(c) $g(x) = \frac{x + 1}{x - 1}$; $I = [2, 3]$

## Hint

The MVT needs continuity on the closed interval and differentiability on the open interval.

## Solution

**(a)** $f$ is a polynomial, so the MVT applies. $f'(x) = x^2$ and $\frac{f(3) - f(-3)}{3 - (-3)} = \frac{9 - (-9)}{6} = 3$, so $c^2 = 3$, i.e. $\boxed{c = \pm\sqrt3}$ (both in $(-3,3)$).

**(b)** $F$ is continuous on $[-1,1]$ but $F'(x) = \frac35x^{-2/5}$ does not exist at $x = 0 \in (-1,1)$. The MVT does not apply. (If one ignores the hypothesis, $F'(c) = \frac{F(1)-F(-1)}{2} = 1$ gives $c = \pm(3/5)^{5/2} \approx \pm 0.465$, but the theorem still does not apply.)

**(c)** $g$ is continuous on $[2,3]$ (the pole $x = 1$ is outside) and differentiable on $(2,3)$, so the MVT applies. $g'(x) = -\frac{2}{(x-1)^2}$ and the secant slope is $\frac{g(3) - g(2)}{1} = 2 - 3 = -1$, so $-\frac{2}{(c-1)^2} = -1$, $(c-1)^2 = 2$, and $\boxed{c = 1 + \sqrt2 \approx 2.414}$ (the other root $1-\sqrt2$ is outside $[2,3]$).
