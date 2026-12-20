---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 3
question_label: "14.7 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-6, use Stokes's Theorem to calculate $\displaystyle\iint_S (\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS$.

$\mathbf{F} = (y + z)\mathbf{i} + (x^2 + z^2)\mathbf{j} + y\mathbf{k}$; $S$ is the half-cylinder $z = \sqrt{1 - x^2}$ between $y = 0$ and $y = 1$ and $\mathbf{n}$ is the upper normal.

## Hint

$\operatorname{curl}\mathbf{F} = (1 - 2z, 1, 2x - 1)$ and $\mathbf{n}\,dS = (x/z, 0, 1)\,dx\,dy$.

## Solution

$\operatorname{curl}\mathbf{F} = (1 - 2z, 1, 2x - 1)$. For $z = \sqrt{1 - x^2}$, $\mathbf{n}\,dS = (x/z, 0, 1)\,dx\,dy$, so
$$\operatorname{curl}\mathbf{F}\cdot\mathbf{n}\,dS = \left((1 - 2z)\frac{x}{z} + 2x - 1\right)dx\,dy = \left(\frac{x}{z} - 1\right)dx\,dy.$$
Here $-1 \le x \le 1$ and $0 \le y \le 1$. The term $x/z = x/\sqrt{1 - x^2}$ is odd, so its integral vanishes, and
$$\iint_S = -\int_{-1}^1\int_0^1 dy\,dx = \boxed{-2}.
