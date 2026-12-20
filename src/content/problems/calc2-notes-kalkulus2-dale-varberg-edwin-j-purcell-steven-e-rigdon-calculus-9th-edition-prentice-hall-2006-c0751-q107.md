---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 14
question_label: "14.6 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = (x^3 + y)\mathbf{i} + (y^3 + z)\mathbf{j} + (x + z^3)\mathbf{k}$; $S$ is the region $x^2 + z^2 \le y^2$, $x^2 + y^2 + z^2 \le 1$, $y \ge 0$. Hint: Make a transformation similar to spherical coordinates and use the methods of Section 13.9 to get the Jacobian.

## Hint

$\operatorname{div}\mathbf{F} = 3(x^2+y^2+z^2) = 3\rho^2$. The region is a cone of half-angle $45^\circ$ about the $y$-axis inside the unit sphere.

## Solution

$\operatorname{div}\mathbf{F} = 3x^2 + 3y^2 + 3z^2 = 3\rho^2$. Use spherical-like coordinates about the $y$-axis, with $\phi$ the angle from the positive $y$-axis. The cone $x^2 + z^2 \le y^2$ is $0 \le \phi \le \pi/4$, the sphere gives $0 \le \rho \le 1$, and $0 \le \theta \le 2\pi$. Then
$$\iint_{\partial S} = \iiint_S 3\rho^2\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 3\cdot\frac{1}{5}\cdot 2\pi\cdot\left(1 - \frac{\sqrt{2}}{2}\right) = \boxed{\frac{3\pi(2 - \sqrt{2})}{5}}.
