---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 9
question_label: "14.4 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q040.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use the vector forms of Green's Theorem to calculate (a) $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds$ and (b) $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds$.

$\mathbf{F} = y^2\mathbf{i} + x^2\mathbf{j}$; $C$ is the boundary of unit square with vertices $(0, 0)$, $(1, 0)$, $(1, 1)$, and $(0, 1)$.

## Hint

For (a) use $\iint_S \operatorname{div}\mathbf{F}\,dA$. For (b) use $\iint_S (\operatorname{curl}\mathbf{F}\cdot\mathbf{k})\,dA$.

## Solution

Here $\mathbf{F} = y^2\mathbf{i} + x^2\mathbf{j}$, so
$$\operatorname{div}\mathbf{F} = 0 + 0 = 0, \qquad \operatorname{curl}\mathbf{F}\cdot\mathbf{k} = \frac{\partial}{\partial x}(x^2) - \frac{\partial}{\partial y}(y^2) = 2x - 2y.$$
(a) $\oint_C \mathbf{F}\cdot\mathbf{n}\,ds = \iint_S 0\,dA = \boxed{0}$.

(b) $\oint_C \mathbf{F}\cdot\mathbf{T}\,ds = \iint_S (2x - 2y)\,dA = 2\left(\frac{1}{2}\right) - 2\left(\frac{1}{2}\right) = \boxed{0}$, since each first moment over the unit square equals $1/2$.
