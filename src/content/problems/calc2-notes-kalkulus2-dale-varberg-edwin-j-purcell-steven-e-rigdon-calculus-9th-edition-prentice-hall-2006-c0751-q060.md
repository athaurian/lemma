---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q060"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 29
question_label: "14.4 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q060.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 764)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In each of the following problems, plot the graph of $f(x, y)$ and the corresponding gradient field $\mathbf{F} = \nabla f$ on $S = \{(x, y): -3 \le x \le 3, -3 \le y \le 3\}$. Note that, in each case, $\operatorname{curl}\mathbf{F} = \mathbf{0}$ (Theorem 14.3D), and so there is no tendency for rotation around any point.

Let $f(x, y) = \sin x\sin y$.
(a) By visually examining the field $\mathbf{F}$, guess where $\operatorname{div}\mathbf{F}$ is positive and where it is negative. Then calculate $\operatorname{div}\mathbf{F}$ to check on your guesses.
(b) Calculate the flux of $\mathbf{F}$ across the boundary of $S$; then calculate it across the boundary of $T = \{(x, y): 0 \le x \le 3, 0 \le y \le 3\}$.

## Hint

$\mathbf{F} = \cos x\sin y\,\mathbf{i} + \sin x\cos y\,\mathbf{j}$ and $\operatorname{div}\mathbf{F} = -2\sin x\sin y$.

## Solution

Here $\mathbf{F} = \cos x\sin y\,\mathbf{i} + \sin x\cos y\,\mathbf{j}$.

(a) On the square $S$, $\sin x\sin y > 0$ in the first and third quadrants (relative to the axes through the center) and negative in the other two, so the divergence should be negative in the first and third quadrants and positive in the second and fourth. Indeed,
$$\operatorname{div}\mathbf{F} = -\sin x\sin y - \sin x\sin y = -2\sin x\sin y.$$

(b) On $S$: since $\sin$ is odd and $[-3, 3]$ is symmetric,
$$\iint_S (-2\sin x\sin y)\,dA = -2\left(\int_{-3}^3\sin x\,dx\right)^2 = \boxed{0}.$$
On $T$:
$$\iint_T (-2\sin x\sin y)\,dA = -2\left(\int_0^3\sin x\,dx\right)^2 = -2(1 - \cos 3)^2 \approx \boxed{-7.92}.$$
