---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q016"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 16
question_label: "14.3 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q016.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(-1,1)}^{(4,2)} \left(y - \frac{1}{x^2}\right)dx + \left(x - \frac{1}{y^2}\right)dy$

## Hint

Integrate $y - x^{-2}$ in $x$ and $x - y^{-2}$ in $y$, and see whether the pieces fit one function.

## Solution

With $M = y - x^{-2}$ and $N = x - y^{-2}$,
$$\frac{\partial M}{\partial y} = 1 = \frac{\partial N}{\partial x},$$
so the integral is independent of path. A potential is $f(x, y) = xy + \dfrac{1}{x} + \dfrac{1}{y}$, since $f_x = y - x^{-2}$ and $f_y = x - y^{-2}$. Then
$$\int_{(-1,1)}^{(4,2)} = f(4, 2) - f(-1, 1) = \frac{35}{4} - (-1) = \boxed{\frac{39}{4}}.$$
