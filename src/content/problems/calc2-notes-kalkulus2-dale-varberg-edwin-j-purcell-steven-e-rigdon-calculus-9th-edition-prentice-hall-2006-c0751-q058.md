---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q058"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 27
question_label: "14.4 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q058.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 764)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In each of the following problems, plot the graph of $f(x, y)$ and the corresponding gradient field $\mathbf{F} = \nabla f$ on $S = \{(x, y): -3 \le x \le 3, -3 \le y \le 3\}$. Note that, in each case, $\operatorname{curl}\mathbf{F} = \mathbf{0}$ (Theorem 14.3D), and so there is no tendency for rotation around any point.

Let $f(x, y) = x^2 + y^2$.
(a) By visually examining the field $\mathbf{F}$, convince yourself that $\operatorname{div}\mathbf{F} > 0$ on $S$. Then calculate $\operatorname{div}\mathbf{F}$.
(b) Calculate the flux of $\mathbf{F}$ across the boundary of $S$.

## Hint

$\mathbf{F} = \nabla f = 2x\mathbf{i} + 2y\mathbf{j}$. The flux across the boundary is $\iint_S \operatorname{div}\mathbf{F}\,dA$.

## Solution

Here $\mathbf{F} = \nabla f = 2x\mathbf{i} + 2y\mathbf{j}$, which points radially outward and grows with distance, so $\operatorname{div}\mathbf{F} > 0$.

(a) $\operatorname{div}\mathbf{F} = 2 + 2 = 4$.

(b) The region $S$ is the square of side $6$ and area $36$. By the vector form of Green's Theorem,
$$\operatorname{flux} = \iint_S 4\,dA = 4\cdot 36 = \boxed{144}.$$
