---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 12
question_label: "14.7 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, use Stokes's Theorem to calculate $\displaystyle\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = (y - z)\mathbf{i} + (z - x)\mathbf{j} + (x - y)\mathbf{k}$; $C$ is the ellipse which is the intersection of the plane $x + z = 1$ and the cylinder $x^2 + y^2 = 1$, oriented clockwise as viewed from above.

## Hint

Compute $\operatorname{curl}\mathbf{F}$.

## Solution

$\operatorname{curl}\mathbf{F} = (-2, -2, -2)$. Take $S$ to be the disk in the plane $z = 1 - x$ over the unit disk. The clockwise orientation viewed from above corresponds to the downward normal $\mathbf{n}\,dS = (-1, 0, -1)\,dx\,dy$ (the upward one is $(1, 0, 1)\,dx\,dy$). Then
$$(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = 2 + 0 + 2 = 4\,dx\,dy,$$
and the area of the unit disk is $\pi$. Hence
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \boxed{4\pi}.$$
