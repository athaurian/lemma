---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q020"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 20
question_label: "14.3 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q020.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(0,0,0)}^{(\pi,\pi,0)} (\cos x + 2yz)\,dx + (\sin y + 2xz)\,dy + (z + 2xy)\,dz$

## Hint

Integrate $\cos x + 2yz$ in $x$ and $\sin y + 2xz$ in $y$, then use the $z$-component to finish.

## Solution

With $M = \cos x + 2yz$, $N = \sin y + 2xz$, $P = z + 2xy$,
$$\frac{\partial M}{\partial y} = 2z = \frac{\partial N}{\partial x}, \qquad \frac{\partial M}{\partial z} = 2y = \frac{\partial P}{\partial x}, \qquad \frac{\partial N}{\partial z} = 2x = \frac{\partial P}{\partial y},$$
so the integral is independent of path. A potential is
$$f(x, y, z) = \sin x - \cos y + 2xyz + \frac{z^2}{2}.$$
Hence
$$\int_{(0,0,0)}^{(\pi,\pi,0)} = f(\pi, \pi, 0) - f(0, 0, 0) = (0 + 1 + 0) - (0 - 1 + 0) = \boxed{2}.$$
