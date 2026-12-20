---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q019"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 19
question_label: "14.3 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q019.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(0,0,0)}^{(-1,0,\pi)} (y + z)\,dx + (x + z)\,dy + (x + y)\,dz$

## Hint

The integrand is symmetric in $x$, $y$, $z$. Try $f = xy + xz + yz$.

## Solution

With $M = y + z$, $N = x + z$, $P = x + y$,
$$\frac{\partial M}{\partial y} = 1 = \frac{\partial N}{\partial x}, \qquad \frac{\partial M}{\partial z} = 1 = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = 1 = \frac{\partial P}{\partial y},$$
so the integral is independent of path. A potential is $f(x, y, z) = xy + xz + yz$. Hence
$$\int_{(0,0,0)}^{(-1,0,\pi)} = f(-1, 0, \pi) - f(0, 0, 0) = -\pi - 0 = \boxed{-\pi}.$$
