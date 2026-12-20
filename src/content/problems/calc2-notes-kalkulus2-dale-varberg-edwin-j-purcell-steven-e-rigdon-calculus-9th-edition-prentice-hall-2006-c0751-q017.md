---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q017"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 17
question_label: "14.3 Exercise 17"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q017.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(0,0,0)}^{(1,1,1)} (6xy^3 + 2z^2)\,dx + 9x^2y^2\,dy + (4xz + 1)\,dz$

Hint: Try the path consisting of line segments from $(0, 0, 0)$ to $(1, 0, 0)$ to $(1, 1, 0)$ to $(1, 1, 1)$.

## Hint

Match each component with a potential term: $6xy^3$ and $9x^2y^2$ come from $3x^2y^3$, $2z^2$ from $2xz^2$, and $1$ from $z$.

## Solution

With $M = 6xy^3 + 2z^2$, $N = 9x^2y^2$, $P = 4xz + 1$,
$$\frac{\partial M}{\partial y} = 18xy^2 = \frac{\partial N}{\partial x}, \qquad \frac{\partial M}{\partial z} = 4z = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = 0 = \frac{\partial P}{\partial y},$$
so the integral is independent of path. A potential is
$$f(x, y, z) = 3x^2y^3 + 2xz^2 + z,$$
as one checks by differentiating. Hence
$$\int_{(0,0,0)}^{(1,1,1)} = f(1, 1, 1) - f(0, 0, 0) = 3 + 2 + 1 = \boxed{6}.$$
