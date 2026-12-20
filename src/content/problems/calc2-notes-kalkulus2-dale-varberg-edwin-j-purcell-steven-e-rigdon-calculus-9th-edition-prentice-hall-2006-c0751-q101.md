---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q101"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 8
question_label: "14.6 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q101.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = (x^2 + \cos yz)\mathbf{i} + (y - e^z)\mathbf{j} + (z^2 + x^2)\mathbf{k}$; $S$ is the solid bounded by $x^2 + y^2 = 4$, $x + z = 2$, $z = 0$.

## Hint

$\operatorname{div}\mathbf{F} = 2x + 1 + 2z$. The cylinder is symmetric in $x$, and $z$ runs from $0$ to $2 - x$.

## Solution

$\operatorname{div}\mathbf{F} = 2x + 1 + 2z$. Over the solid $x^2 + y^2 \le 4$, $0 \le z \le 2 - x$:

- $\iiint 2z\,dV = \iint (2 - x)^2 dA = \iint (4 - 4x + x^2)\,dA = 16\pi + 4\pi = 20\pi$, using $\iint x\,dA = 0$ and $\iint x^2\,dA = 4\pi$.
- $\iiint 1\,dV = \iint (2 - x)\,dA = 8\pi$.
- $\iiint 2x\,dV = \iint 2x(2 - x)\,dA = -2\iint x^2\,dA = -8\pi$, since the upper limit $z = 2 - x$ depends on $x$.

Adding, $\iint_{\partial S} = 20\pi + 8\pi - 8\pi = \boxed{20\pi}.$
