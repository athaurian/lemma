---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q061"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 30
question_label: "14.4 Exercise 30"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q061.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 764)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In each of the following problems, plot the graph of $f(x, y)$ and the corresponding gradient field $\mathbf{F} = \nabla f$ on $S = \{(x, y): -3 \le x \le 3, -3 \le y \le 3\}$. Note that, in each case, $\operatorname{curl}\mathbf{F} = \mathbf{0}$ (Theorem 14.3D), and so there is no tendency for rotation around any point.

Let $f(x, y) = \exp(-(x^2 + y^2)/4)$. Guess where $\operatorname{div}\mathbf{F}$ is positive and where it is negative. Then determine this analytically.

## Hint

$\mathbf{F} = -\frac{x}{2}e^{-r^2/4}\mathbf{i} - \frac{y}{2}e^{-r^2/4}\mathbf{j}$ with $r^2 = x^2 + y^2$.

## Solution

Here
$$\mathbf{F} = \nabla f = -\frac{x}{2}e^{-(x^2+y^2)/4}\mathbf{i} - \frac{y}{2}e^{-(x^2+y^2)/4}\mathbf{j}.$$
The field points inward, so one expects negative divergence near the origin, where the flow is strongest, and positive divergence far out, where it fades. Analytically, with $r^2 = x^2 + y^2$,
$$\frac{\partial}{\partial x}\left(-\frac{x}{2}e^{-r^2/4}\right) = \left(-\frac{1}{2} + \frac{x^2}{4}\right)e^{-r^2/4},$$
and similarly for $y$. Adding,
$$\operatorname{div}\mathbf{F} = \left(-1 + \frac{r^2}{4}\right)e^{-r^2/4} = \left(\frac{r^2}{4} - 1\right)e^{-r^2/4}.$$
So $\operatorname{div}\mathbf{F} < 0$ for $r < 2$, $\operatorname{div}\mathbf{F} > 0$ for $r > 2$, and it vanishes on the circle $r = 2$.
