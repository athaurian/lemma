---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 5
question_label: "14.7 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q122.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Stokes's Theorem to calculate $\displaystyle\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$.

$\mathbf{F} = yz\mathbf{i} + 3xz\mathbf{j} + z^2\mathbf{k}$; $S$ is the part of the sphere $x^2 + y^2 + z^2 = 16$ below the plane $z = 2$ and $\mathbf{n}$ is the outward normal.

## Hint

$\operatorname{curl}\mathbf{F} = (-3x, y, 2z)$. The boundary is the circle $x^2 + y^2 = 12$ in $z = 2$.

## Solution

$\operatorname{curl}\mathbf{F} = (-3x, y, 2z)$. The boundary $C$ is the circle $x^2 + y^2 = 12$ in the plane $z = 2$. At that circle the outward normal of the cap has positive $z$-component, so $C$ is traversed counterclockwise viewed from above.

On $C$: $x = \sqrt{12}\cos t$, $y = \sqrt{12}\sin t$, $z = 2$, and
$$\mathbf{F}\cdot d\mathbf{r} = 2y\,dx + 6x\,dy = \left(-24\sin^2 t + 72\cos^2 t\right)dt.$$
Hence
$$\oint_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi}\left(-24\sin^2 t + 72\cos^2 t\right)dt = -24\pi + 72\pi = \boxed{48\pi}.
