---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q013"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 13
question_label: "14.3 Exercise 13"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q013.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(-1,2)}^{(3,1)} (y^2 + 2xy)\,dx + (x^2 + 2xy)\,dy$

## Hint

Match $M = y^2 + 2xy$ and $N = x^2 + 2xy$. A potential is $f = xy^2 + x^2y$.

## Solution

With $M = y^2 + 2xy$ and $N = x^2 + 2xy$,
$$\frac{\partial M}{\partial y} = 2y + 2x = \frac{\partial N}{\partial x},$$
so by Theorem C the integral is independent of path. A potential is $f(x, y) = xy^2 + x^2y$, since $f_x = y^2 + 2xy$ and $f_y = 2xy + x^2$. By Theorem A,
$$\int_{(-1,2)}^{(3,1)} = f(3, 1) - f(-1, 2) = 12 - (-2) = \boxed{14}.$$
