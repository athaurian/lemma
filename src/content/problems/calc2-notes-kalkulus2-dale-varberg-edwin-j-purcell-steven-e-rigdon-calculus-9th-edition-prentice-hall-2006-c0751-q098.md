---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q098"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 5
question_label: "14.6 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q098.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = x^2yz\,\mathbf{i} + xy^2z\,\mathbf{j} + xyz^2\,\mathbf{k}$; $S$ is the box $0 \le x \le a$, $0 \le y \le b$, $0 \le z \le c$.

## Hint

$\operatorname{div}\mathbf{F} = 6xyz$ and the box variables separate.

## Solution

$\operatorname{div}\mathbf{F} = 2xyz + 2xyz + 2xyz = 6xyz$, so
$$\iint_{\partial S} = \iiint_S 6xyz\,dV = 6\left(\int_0^a x\,dx\right)\left(\int_0^b y\,dy\right)\left(\int_0^c z\,dz\right) = 6\cdot\frac{a^2}{2}\cdot\frac{b^2}{2}\cdot\frac{c^2}{2} = \boxed{\frac{3a^2b^2c^2}{4}}.
