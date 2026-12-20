---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q125"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 8
question_label: "14.7 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q125.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, use Stokes's Theorem to calculate $\displaystyle\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = y\mathbf{i} + z\mathbf{j} + x\mathbf{k}$; $C$ is the triangular curve with vertices $(0, 0, 0)$, $(2, 0, 0)$, and $(0, 2, 2)$, oriented counterclockwise as viewed from above.

## Hint

$\operatorname{curl}\mathbf{F} = (-1, -1, -1)$ and the plane of the triangle has normal $(0, -1, 1)$.

## Solution

$\operatorname{curl}\mathbf{F} = (-1, -1, -1)$. The triangle lies in the plane $z = y$ (normal $(0, -1, 1)$). Counterclockwise from above means the normal has positive $z$-component, so $\mathbf{n}\,dS = (0, -1, 1)\,dx\,dy$. Then
$$\operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS = (1 - 1)\,dx\,dy = 0,$$
and therefore
$$\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \boxed{0}.
