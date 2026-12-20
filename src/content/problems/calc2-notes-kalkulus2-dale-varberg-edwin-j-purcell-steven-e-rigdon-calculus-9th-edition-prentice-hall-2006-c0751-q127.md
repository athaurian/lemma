---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 10
question_label: "14.7 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-12, use Stokes's Theorem to calculate $\displaystyle\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = y(x^2 + y^2)\mathbf{i} - x(x^2 + y^2)\mathbf{j}$; $C$ is the rectangular path from $(0, 0, 0)$ to $(1, 0, 0)$ to $(1, 1, 1)$ to $(0, 1, 1)$ to $(0, 0, 0)$.

## Hint

Compute the four edge integrals directly, since the path is not planar.

## Solution

On the edge $(0,0,0)\to(1,0,0)$: $y = z = 0$, so $\mathbf{F} = \mathbf{0}$ and the integral is $0$.

On $(1,0,0)\to(1,1,1)$: $x = 1$, $y = z = t$, $d\mathbf{r} = (0, 1, 1)\,dt$, and $\mathbf{F} = (t(1 + t^2), -(1 + t^2), 0)$, giving $\int_0^1 -(1 + t^2)\,dt = -\frac{4}{3}$.

On $(1,1,1)\to(0,1,1)$: $y = z = 1$, $d\mathbf{r} = (dx, 0, 0)$, and $\mathbf{F} = ((x^2 + 1), -x(x^2 + 1), 0)$, giving
$$\int_1^0 (x^2 + 1)\,dx = -\frac{4}{3}.$$

On $(0,1,1)\to(0,0,0)$: $x = 0$, $y = z = t$, $d\mathbf{r} = (0, dt, dt)$, and $\mathbf{F} = (t\cdot t^2, 0, 0)$ is orthogonal to $d\mathbf{r}$, giving $0$.

Summing, $\oint_C = \boxed{-\frac{8}{3}}$.
