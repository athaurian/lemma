---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 12
question_label: "14.6 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = 2z\mathbf{i} + x\mathbf{j} + z^2\mathbf{k}$; $S$ is the solid cylindrical shell $1 \le x^2 + y^2 \le 4$, $0 \le z \le 2$.

## Hint

$\operatorname{div}\mathbf{F} = 2$ and the shell volume is $\pi(4 - 1)\cdot 2$.

## Solution

$\operatorname{div}\mathbf{F} = 0 + 0 + 2z = 2z$. The shell has cross-sectional area $\pi(4 - 1) = 3\pi$, so
$$\iint_{\partial S} = \iiint_S 2z\,dV = 2\left(\int_0^2 z\,dz\right)(3\pi) = 2\cdot 2\cdot 3\pi = \boxed{12\pi}.$$
