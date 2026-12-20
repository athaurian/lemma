---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q070"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 9
question_label: "14.5 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q070.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use Theorem B to calculate the flux of $\mathbf{F}$ across $G$.

$\mathbf{F}(x, y, z) = -y\mathbf{i} + x\mathbf{j}$; $G$ is the part of the plane $z = 8x - 4y - 5$ above the triangle with vertices $(0, 0, 0)$, $(0, 1, 0)$, and $(1, 0, 0)$.

## Hint

For $z = f(x,y)$ with upward normal, $\mathbf{n}\,dS = (-f_x, -f_y, 1)\,dx\,dy$.

## Solution

For $z = 8x - 4y - 5$, $\mathbf{n}\,dS = (-8, 4, 1)\,dx\,dy$. With $\mathbf{F} = (-y, x, 0)$,
$$\mathbf{F}\cdot\mathbf{n}\,dS = 8y + 4x.$$
The triangle is $0 \le x \le 1$, $0 \le y \le 1 - x$. Hence
$$\text{flux} = \int_0^1\int_0^{1-x}(8y + 4x)\,dy\,dx = \int_0^1 4(1 - x)\,dx = \boxed{2}.
