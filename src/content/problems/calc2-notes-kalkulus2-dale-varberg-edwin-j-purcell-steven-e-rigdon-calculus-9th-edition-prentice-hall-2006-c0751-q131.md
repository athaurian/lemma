---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 14
question_label: "14.7 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F} = x^2\mathbf{i} - 2xy\mathbf{j} + yz^2\mathbf{k}$ and $\partial S$ be the boundary of the surface $z = xy$, $0 \le x \le 1$, $0 \le y \le 1$, oriented counterclockwise as viewed from above. Use Stokes's Theorem and Problem 13 to evaluate $\oint_{\partial S}\mathbf{F}\cdot\mathbf{T}\,ds$.

## Hint

$\operatorname{curl}\mathbf{F} = (z^2, 0, -2y)$ and $\mathbf{n}\,dS = (-y, -x, 1)\,dx\,dy$.

## Solution

$\operatorname{curl}\mathbf{F} = (z^2, 0, -2y)$. For $z = xy$, $(-g_x, -g_y, 1) = (-y, -x, 1)$, so
$$(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \left(-y z^2 - 2y\right)dx\,dy = -\left(x^2y^3 + 2y\right)dx\,dy.$$
Then
$$\oint_{\partial S} = -\int_0^1\int_0^1\left(x^2y^3 + 2y\right)dy\,dx = -\left(\frac{1}{3}\cdot\frac{1}{4} + 1\right) = \boxed{-\frac{13}{12}}.
