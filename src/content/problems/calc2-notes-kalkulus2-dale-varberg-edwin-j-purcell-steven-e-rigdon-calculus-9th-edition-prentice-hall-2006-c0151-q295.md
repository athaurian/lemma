---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q295
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.3
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps33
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 175 / book p. 166)
has_diagram: false
---

## Problem

Consider $f(x) = Ax^3 + Bx^2 + Cx + D$ with $A > 0$. Show that $f$ has one local maximum and one local minimum if and only if $B^2 - 3AC > 0$.

## Hint

Study $f'(x) = 3Ax^2 + 2Bx + C$: its discriminant is $4(B^2 - 3AC)$ and it opens upward because $A > 0$.

## Solution

$$f'(x) = 3Ax^2 + 2Bx + C, \qquad f''(x) = 6Ax + 2B.$$

The discriminant of the quadratic $f'$ is

$$\Delta = (2B)^2 - 4(3A)C = 4\left(B^2 - 3AC\right).$$

Since $A > 0$, the parabola $y = f'(x)$ opens upward.

**If $B^2 - 3AC > 0$:** then $\Delta > 0$, so $f'$ has two distinct real roots $r_1 < r_2$, and $f'(x) < 0$ exactly on $(r_1, r_2)$. Hence $f$ increases on $(-\infty, r_1)$, decreases on $(r_1, r_2)$, and increases on $(r_2, \infty)$: $f$ has a local maximum at $r_1$ and a local minimum at $r_2$.

**Conversely, suppose $f$ has a local maximum and a local minimum.** By Fermat's theorem, both occur at critical points where $f' = 0$ (the polynomial is differentiable everywhere). If $B^2 - 3AC \le 0$ then $\Delta \le 0$, so $f'$ has at most one real root (a double root when $\Delta = 0$); in that case $f' \ge 0$ everywhere and $f$ is nondecreasing on $\mathbb{R}$, so it cannot have both a local maximum and a local minimum - a contradiction. Hence $B^2 - 3AC > 0$.

This proves the equivalence. $\blacksquare$
