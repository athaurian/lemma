---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 10
question_label: "14.6 Exercise 10"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q103.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = x^2\mathbf{i} + y^2\mathbf{j} + z^2\mathbf{k}$; $S$ is the solid enclosed by $x + y + z = 4$, $x = 0$, $y = 0$, $z = 0$.

## Hint

$\operatorname{div}\mathbf{F} = 2(x+y+z)$ and the tetrahedron has centroid $(1,1,1)$.

## Solution

$\operatorname{div}\mathbf{F} = 2(x + y + z)$. The tetrahedron has volume $\frac{4^3}{6} = \frac{32}{3}$ and centroid $(1, 1, 1)$, so $\iiint x\,dV = \iiint y\,dV = \iiint z\,dV = \frac{32}{3}$. Hence
$$\iint_{\partial S} = 2\cdot 3\cdot\frac{32}{3} = \boxed{64}.
