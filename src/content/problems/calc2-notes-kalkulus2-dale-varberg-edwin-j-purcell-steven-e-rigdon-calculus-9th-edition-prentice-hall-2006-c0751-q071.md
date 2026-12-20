---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q071"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 10
question_label: "14.5 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q071.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use Theorem B to calculate the flux of $\mathbf{F}$ across $G$.

$\mathbf{F}(x, y, z) = (9 - x^2)\mathbf{j}$; $G$ is the part of the plane $2x + 3y + 6z = 6$ in the first octant.

## Hint

Solve $z = 1 - x/3 - y/2$, then $\mathbf{n}\,dS = (1/3, 1/2, 1)\,dx\,dy$.

## Solution

With $z = 1 - \frac{x}{3} - \frac{y}{2}$, the upward normal satisfies $\mathbf{n}\,dS = \left(\frac{1}{3}, \frac{1}{2}, 1\right)dx\,dy$. Since $\mathbf{F} = (0, 9 - x^2, 0)$,
$$\mathbf{F}\cdot\mathbf{n}\,dS = \frac{9 - x^2}{2}\,dx\,dy.$$
The projection is the triangle $0 \le x \le 3$, $0 \le y \le 2(1 - x/3)$. Hence
$$\text{flux} = \frac{1}{2}\int_0^3 (9 - x^2)\cdot 2\left(1 - \frac{x}{3}\right)dx = \int_0^3\left(9 - 3x - x^2 + \frac{x^3}{3}\right)dx = \boxed{\frac{45}{4}}.
