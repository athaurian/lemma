---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 11
question_label: "14.7 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, use Stokes's Theorem to calculate $\displaystyle\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = (z - y)\mathbf{i} + y\mathbf{j} + x\mathbf{k}$; $C$ is the intersection of the cylinder $x^2 + y^2 = x$ with the sphere $x^2 + y^2 + z^2 = 1$, oriented counterclockwise as viewed from above.

## Hint

$\operatorname{curl}\mathbf{F} = \mathbf{k}$. Use the upper spherical cap over the disk $x^2 + y^2 \le x$.

## Solution

$\operatorname{curl}\mathbf{F} = (0, 0, 1)$. The curve $C$ bounds the upper spherical cap $S$ over the disk $R: x^2 + y^2 \le x$, which has radius $\frac{1}{2}$ and area $\frac{\pi}{4}$. With the upward normal, $\mathbf{n}\,dS = (-z_x, -z_y, 1)\,dx\,dy$, so
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S \mathbf{k}\cdot\mathbf{n}\,dS = \iint_R 1\,dx\,dy = \boxed{\frac{\pi}{4}}.
