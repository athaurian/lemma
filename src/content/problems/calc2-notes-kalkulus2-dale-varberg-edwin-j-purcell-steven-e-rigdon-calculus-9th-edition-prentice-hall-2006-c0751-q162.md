---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q162"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 13
question_label: "Sample Test Problem 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q162.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\iint_G (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$, where
$$\mathbf{F} = x^3y\,\mathbf{i} + e^y\,\mathbf{j} + z\tan\left(\frac{xyz}{4}\right)\mathbf{k}$$
and $G$ is the part of the sphere $x^2 + y^2 + z^2 = 2$ above the plane $z = 1$ and $\mathbf{n}$ is the upward unit normal.

## Hint

Use Stokes's Theorem. The boundary is the circle $x^2 + y^2 = 1$ in $z = 1$.

## Solution

The boundary of $G$ is the circle $C: x^2 + y^2 = 1$, $z = 1$, oriented counterclockwise viewed from above. By Stokes's Theorem,
$$\iint_G (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \oint_C \mathbf{F}\cdot d\mathbf{r}.$$
On $z = 1$, $dz = 0$, so
$$\mathbf{F}\cdot d\mathbf{r} = x^3y\,dx + e^y\,dy + \tan\left(\frac{xy}{4}\right)dz = x^3y\,dx + e^y\,dy.$$
With $x = \cos t$, $y = \sin t$, $\oint_C x^3y\,dx = -\int_0^{2\pi}\cos^3 t\sin^2 t\,dt = 0$ (odd symmetry), and $\oint_C e^y\,dy = 0$ (exact differential). Hence the integral is $\boxed{0}$.
