---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q104"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 11
question_label: "14.6 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q104.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = 2x\mathbf{i} + 3y\mathbf{j} + 4z\mathbf{k}$; $S$ is the solid spherical shell $9 \le x^2 + y^2 + z^2 \le 25$.

## Hint

$\operatorname{div}\mathbf{F} = 9$ and the shell volume is $\frac{4}{3}\pi(5^3 - 3^3)$.

## Solution

$\operatorname{div}\mathbf{F} = 2 + 3 + 4 = 9$. The shell volume is $\frac{4}{3}\pi(125 - 27) = \frac{392\pi}{3}$. Hence
$$\iint_{\partial S} = 9\cdot\frac{392\pi}{3} = \boxed{1176\pi}.
