---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 4
question_label: "14.7 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q121.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Stokes's Theorem to calculate $\displaystyle\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$.

$\mathbf{F} = xz^2\mathbf{i} + x^3\mathbf{j} + \cos xz\,\mathbf{k}$; $S$ is the part of the ellipsoid $x^2 + y^2 + 3z^2 = 1$ below the $xy$-plane and $\mathbf{n}$ is the lower normal.

## Hint

The boundary is the ellipse $x^2 + y^2 = 1$ in the plane $z = 0$. Lower normal means clockwise as viewed from above.

## Solution

$\operatorname{curl}\mathbf{F} = (0,\ 2xz + z\sin xz,\ 3x^2)$. The boundary $C$ of $S$ is the ellipse $x^2 + y^2 = 1$ in $z = 0$, and the lower normal induces the clockwise orientation viewed from above.

On $z = 0$, $\mathbf{F} = (0, x^3, 1)$ and $d\mathbf{r} = (dx, dy, 0)$, so $\mathbf{F}\cdot d\mathbf{r} = x^3\,dy$. With the clockwise parametrization $x = \cos t$, $y = -\sin t$,
$$\oint_C x^3\,dy = \int_0^{2\pi}\cos^3 t\,(-\cos t)\,dt = -\int_0^{2\pi}\cos^4 t\,dt = \boxed{-\frac{3\pi}{4}}.
