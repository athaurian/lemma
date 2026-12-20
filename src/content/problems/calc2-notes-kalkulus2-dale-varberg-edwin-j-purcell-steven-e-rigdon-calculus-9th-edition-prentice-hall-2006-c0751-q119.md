---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 2
question_label: "14.7 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q119.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Stokes's Theorem to calculate $\displaystyle\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$.

$\mathbf{F} = xy\mathbf{i} + yz\mathbf{j} + xz\mathbf{k}$; $S$ is the triangular surface with vertices $(0, 0, 0)$, $(1, 0, 0)$, and $(0, 2, 1)$ and $\mathbf{n}$ is the upper normal.

## Hint

$\operatorname{curl}\mathbf{F} = (-y, -z, -x)$. The plane through the vertices is $z = y/2$.

## Solution

$\operatorname{curl}\mathbf{F} = (-y, -z, -x)$. The surface lies in the plane through the vertices, which is $z = y/2$, so the upper normal satisfies $\mathbf{n}\,dS = (0, -1/2, 1)\,dx\,dy$. Hence
$$\operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS = \left(\frac{y}{2} - x\right)dx\,dy.$$
The projection is the triangle $0 \le x \le 1$, $0 \le y \le 2(1 - x)$. Then
$$\int_0^1\int_0^{2-2x}\left(\frac{y}{2} - x\right)dy\,dx = \int_0^1\left(\frac{(2-2x)^2}{4} - x(2-2x)\right)dx = \frac{1}{3} - \frac{2}{3} = \boxed{-\frac{1}{3}}.
