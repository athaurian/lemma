---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q072"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 11
question_label: "14.5 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q072.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-12, use Theorem B to calculate the flux of $\mathbf{F}$ across $G$.

$\mathbf{F}(x, y, z) = y\mathbf{i} - x\mathbf{j} + 2\mathbf{k}$; $G$ is the surface determined by $z = \sqrt{1 - y^2}$, $0 \le x \le 5$.

## Hint

The surface is half of the cylinder $y^2 + z^2 = 1$. Use $\mathbf{n}\,dS = (0, y/z, 1)\,dx\,dy$.

## Solution

For $z = \sqrt{1 - y^2}$, $z_y = -y/z$, so $\mathbf{n}\,dS = (0, y/z, 1)\,dx\,dy$ (upward). Then
$$\mathbf{F}\cdot\mathbf{n}\,dS = -\frac{xy}{z} + 2.$$
Here $0 \le x \le 5$ and $-1 \le y \le 1$. The term $xy/z$ is odd in $y$, so its integral vanishes. Therefore
$$\text{flux} = \iint 2\,dx\,dy = 2\cdot 5\cdot 2 = \boxed{20}.
