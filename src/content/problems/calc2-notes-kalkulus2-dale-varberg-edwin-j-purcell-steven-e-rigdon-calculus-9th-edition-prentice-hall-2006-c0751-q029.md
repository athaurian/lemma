---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q029"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 29
question_label: "14.3 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

This problem shows the need for simple connectedness in the "if" statement of Theorem C. Let $\mathbf{F} = (y\mathbf{i} - x\mathbf{j})/(x^2 + y^2)$ on the set $D = \{(x, y): x^2 + y^2 \ne 0\}$. Show each of the following.
(a) The condition $\partial M/\partial y = \partial N/\partial x$ holds on $D$.
(b) $\mathbf{F}$ is not conservative on $D$.

Hint: To establish part (b), show that $\int_C \mathbf{F}\cdot d\mathbf{r} = -2\pi$ where $C$ is the circle with parametric equations $x = \cos t$, $y = \sin t$, $0 \le t \le 2\pi$.

## Hint

For (a) differentiate quotients. For (b) evaluate the integral on the circle and use the equivalence of conservatism with path independence.

## Solution

(a) Here $M = \dfrac{y}{x^2 + y^2}$ and $N = \dfrac{-x}{x^2 + y^2}$. For $(x, y) \ne (0, 0)$,
$$\frac{\partial M}{\partial y} = \frac{(x^2 + y^2) - y(2y)}{(x^2 + y^2)^2} = \frac{x^2 - y^2}{(x^2 + y^2)^2},$$
$$\frac{\partial N}{\partial x} = \frac{-(x^2 + y^2) + x(2x)}{(x^2 + y^2)^2} = \frac{x^2 - y^2}{(x^2 + y^2)^2}.$$
The two agree on $D$.

(b) On $C$: $x = \cos t$, $y = \sin t$, so $\mathbf{F} = \sin t\,\mathbf{i} - \cos t\,\mathbf{j}$ and $d\mathbf{r} = (-\sin t\,\mathbf{i} + \cos t\,\mathbf{j})\,dt$. Hence
$$\mathbf{F}\cdot d\mathbf{r} = (-\sin^2 t - \cos^2 t)\,dt = -dt,$$
and
$$\int_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi}(-1)\,dt = -2\pi.$$
A conservative field would have zero circulation around every closed path (Theorem C), so $\mathbf{F}$ is not conservative on $D$. The set $D$ is not simply connected, which is exactly why Theorem D does not apply.
