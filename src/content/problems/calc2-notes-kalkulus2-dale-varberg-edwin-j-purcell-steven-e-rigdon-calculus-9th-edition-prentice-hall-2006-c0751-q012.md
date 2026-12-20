---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q012"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 12
question_label: "14.3 Exercise 12"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q012.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-12, determine whether the given field $\mathbf{F}$ is conservative. If so, find $f$ so that $\mathbf{F} = \nabla f$; if not, state that $\mathbf{F}$ is not conservative. See Examples 2 and 4.

$\mathbf{F}(x, y, z) = (1 + 2yz^2)\mathbf{j} + (1 + 2y^2z)\mathbf{k}$

## Hint

Only $N$ and $P$ are nonzero, so the only condition to check is $N_z = P_y$.

## Solution

Here $M = 0$, $N = 1 + 2yz^2$, $P = 1 + 2y^2z$. Then
$$\frac{\partial N}{\partial z} = 4yz = \frac{\partial P}{\partial y},$$
and all partials involving $M$ vanish, so the field is conservative. Integrating $N$ in $y$,
$$f(x, y, z) = y + y^2z^2 + g(x, z).$$
Differentiating in $z$ gives $2y^2z + g_z = 1 + 2y^2z$, so $g_z = 1$ and $g = z$ up to a constant. Hence
$$f(x, y, z) = y + y^2z^2 + z + C.$$
