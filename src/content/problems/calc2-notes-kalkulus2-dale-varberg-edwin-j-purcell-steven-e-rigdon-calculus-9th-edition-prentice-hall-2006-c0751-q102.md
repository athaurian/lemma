---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 9
question_label: "14.6 Exercise 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = (x + z^2)\mathbf{i} + (y - z^2)\mathbf{j} + x\mathbf{k}$; $S$ is the solid $0 \le y^2 + z^2 \le 1$, $0 \le x \le 2$.

## Hint

$\operatorname{div}\mathbf{F} = 2$, and the solid is a cylinder of radius $1$ and length $2$.

## Solution

$\operatorname{div}\mathbf{F} = 1 + 1 + 0 = 2$. The solid is a cylinder of radius $1$ and length $2$, with volume $2\pi$. Hence
$$\iint_{\partial S} = \iiint_S 2\,dV = \boxed{4\pi}.
