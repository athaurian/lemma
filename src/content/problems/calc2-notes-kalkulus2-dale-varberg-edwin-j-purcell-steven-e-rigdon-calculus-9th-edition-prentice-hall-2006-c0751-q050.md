---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q050"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 19
question_label: "14.4 Exercise 19"
points: null
language: "en"
topics:
  - "multivariable-functions"
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q050.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Let
$$\mathbf{F} = \frac{y}{x^2 + y^2}\mathbf{i} - \frac{x}{x^2 + y^2}\mathbf{j} = M\mathbf{i} + N\mathbf{j}$$
(a) Show that $\partial N/\partial x = \partial M/\partial y$.
(b) Show, by using the parametrization $x = \cos t$, $y = \sin t$, that $\oint_C M\,dx + N\,dy = -2\pi$, where $C$ is the unit circle.
(c) Why doesn't this contradict Green's Theorem?

## Hint

For (c), ask where $\mathbf{F}$ fails to be defined.

## Solution

(a) With $M = \dfrac{y}{x^2 + y^2}$ and $N = \dfrac{-x}{x^2 + y^2}$,
$$\frac{\partial M}{\partial y} = \frac{(x^2 + y^2) - 2y^2}{(x^2 + y^2)^2} = \frac{x^2 - y^2}{(x^2 + y^2)^2},$$
$$\frac{\partial N}{\partial x} = \frac{-(x^2 + y^2) + 2x^2}{(x^2 + y^2)^2} = \frac{x^2 - y^2}{(x^2 + y^2)^2},$$
so the two agree wherever $(x, y) \ne (0, 0)$.

(b) On the unit circle, $M = \sin t$, $N = -\cos t$, $dx = -\sin t\,dt$, $dy = \cos t\,dt$. Hence
$$M\,dx + N\,dy = -\sin^2 t\,dt - \cos^2 t\,dt = -dt,$$
and
$$\oint_C M\,dx + N\,dy = \int_0^{2\pi}(-1)\,dt = -2\pi.$$

(c) Green's Theorem requires $M$ and $N$ (and their partials) to be defined and continuous on the whole region bounded by $C$. Here $\mathbf{F}$ is undefined at the origin, which lies inside the unit circle. The region is not simply connected, so there is no contradiction.
