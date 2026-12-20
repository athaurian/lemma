---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 7
question_label: "14.7 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q124.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, use Stokes's Theorem to calculate $\displaystyle\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = 2z\mathbf{i} + x\mathbf{j} + 3y\mathbf{k}$; $C$ is the ellipse that is the intersection of the plane $z = x$ and the cylinder $x^2 + y^2 = 4$, oriented clockwise as viewed from above.

## Hint

$\operatorname{curl}\mathbf{F} = (3, 2, 1)$. Clockwise from above means the normal points downward.

## Solution

$\operatorname{curl}\mathbf{F} = (3, 2, 1)$. Take $S$ to be the disk in $z = x$ inside the cylinder. The clockwise orientation from above corresponds to the downward normal $\mathbf{n}\,dS = (1, 0, -1)\,dx\,dy$ (since for $z = x$ the upward one is $(-1, 0, 1)$). Then
$$\operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS = (3 - 1)\,dx\,dy = 2\,dx\,dy,$$
so
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S 2\,dA = 2\cdot 4\pi = \boxed{8\pi}.
