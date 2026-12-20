---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q400"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 10
question_label: "10.4 Exercise 10"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q400.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 543)"
rubric_files: []
has_diagram: false
---

## Problem

In each of Problems 1-20, a parametric representation of a curve is given.
(a) Graph the curve.
(b) Is the curve closed? Is it simple?
(c) Obtain the Cartesian equation of the curve by eliminating the parameter (see Examples 1-4).

10. $x = t^3 - 2t$, $y = t^2 - 2t$; $-3 \le t \le 3$

## Hint

To eliminate $t$, rewrite $x$ in terms of $y$ and $t$ and then solve for $t$. For simplicity, suppose two parameter values give the same point and compare the two equations.

## Solution

(a) The curve starts at $(-21, 15)$ for $t = -3$, passes through $(-4, 8)$ and $(1, 3)$, goes through the origin, reaches $(-1, -1)$ at $t = 1$, then rises through $(4, 0)$ and ends at $(21, 3)$ for $t = 3$. Unlike Problem 9 it is not symmetric.

(b) Not closed: the endpoints $(-21, 15)$ and $(21, 3)$ differ. Simple: if $t_1 \ne t_2$ gave the same point, then from $y$ we would get $t_1 + t_2 = 2$, and from $x$ we would get $t_1^2 + t_1t_2 + t_2^2 = 2$. Substituting $t_2 = 2 - t_1$ turns the second equation into $t_1^2 - 2t_1 + 2 = 0$, which has no real solution. So no point is traced twice.

(c) Since $t^2 = y + 2t$,
$$x = t^3 - 2t = t(y + 2t) - 2t = ty + 2t^2 - 2t = ty + 2y + 2t,$$
so $x - 2y = t(y + 2)$, that is $t = \frac{x - 2y}{y + 2}$. Substituting into $y = t^2 - 2t$ and clearing denominators gives
$$y(y + 2)^2 = (x - 2y)^2 - 2(x - 2y)(y + 2),$$
which simplifies to
$$x^2 - 6xy + 4y^2 - 4x + 4y - y^3 = 0.$$
