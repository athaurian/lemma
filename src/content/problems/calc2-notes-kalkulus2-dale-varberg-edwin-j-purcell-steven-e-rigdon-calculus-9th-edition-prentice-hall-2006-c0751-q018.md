---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q018"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 18
question_label: "14.3 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q018.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(0,1,0)}^{(1,1,1)} (yz + 1)\,dx + (xz + 1)\,dy + (xy + 1)\,dz$

## Hint

Each term mixes two variables with a constant. Try the potential $xyz + x + y + z$.

## Solution

With $M = yz + 1$, $N = xz + 1$, $P = xy + 1$,
$$\frac{\partial M}{\partial y} = z = \frac{\partial N}{\partial x}, \qquad \frac{\partial M}{\partial z} = y = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = x = \frac{\partial P}{\partial y},$$
so the integral is independent of path. A potential is $f(x, y, z) = xyz + x + y + z$. Hence
$$\int_{(0,1,0)}^{(1,1,1)} = f(1, 1, 1) - f(0, 1, 0) = 4 - 1 = \boxed{3}.$$
