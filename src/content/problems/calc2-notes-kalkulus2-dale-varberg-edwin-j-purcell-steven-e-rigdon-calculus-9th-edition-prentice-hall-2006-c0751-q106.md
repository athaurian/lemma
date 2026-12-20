---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q106"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 13
question_label: "14.6 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q106.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = z^2\mathbf{i} + y^2\mathbf{j} + x^2\mathbf{k}$; $S$ is the cylindrical region $x^2 + z^2 \le 1$, $0 \le y \le 10$. Hint: Make the transformation $x = r\cos\theta$, $z = r\sin\theta$, $y = y$ (similar to cylindrical coordinates) and use the methods of Section 13.9 to get the Jacobian.

## Hint

$\operatorname{div}\mathbf{F} = 2y$, and the cylinder has radius $1$ and length $10$.

## Solution

$\operatorname{div}\mathbf{F} = 0 + 2y + 0 = 2y$. With the suggested transformation the Jacobian is $r$, so
$$\iint_{\partial S} = \iiint_S 2y\,dV = 2\left(\int_0^{10} y\,dy\right)\left(\int_0^{2\pi}\int_0^1 r\,dr\,d\theta\right) = 2\cdot 50\cdot\pi = \boxed{100\pi}.
