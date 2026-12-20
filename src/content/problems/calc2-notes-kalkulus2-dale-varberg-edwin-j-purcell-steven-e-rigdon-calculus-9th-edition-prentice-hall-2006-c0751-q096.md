---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q096"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 3
question_label: "14.6 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q096.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = \cos z^2\,\mathbf{i} + y\mathbf{j} + \cos x^2\,\mathbf{k}$; $S$ is the cube $-1 \le x \le 1$, $-1 \le y \le 1$, $-1 \le z \le 1$.

## Hint

The derivative of $\cos z^2$ with respect to $x$ is zero in the divergence.

## Solution

$\operatorname{div}\mathbf{F} = 0 + 1 + 0 = 1$, and the cube has volume $2^3 = 8$. Hence
$$\iint_{\partial S}\mathbf{F}\cdot\mathbf{n}\,dS = \iiint_S 1\,dV = \boxed{8}.
