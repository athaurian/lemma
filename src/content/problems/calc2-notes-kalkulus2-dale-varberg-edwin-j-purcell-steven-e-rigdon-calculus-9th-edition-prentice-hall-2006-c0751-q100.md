---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q100"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 7
question_label: "14.6 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q100.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = x^2\mathbf{i} + y^2\mathbf{j} + z^2\mathbf{k}$; $S$ is the parabolic solid $0 \le z \le 4 - x^2 - y^2$.

## Hint

$\operatorname{div}\mathbf{F} = 2(x+y+z)$. The $x$ and $y$ terms vanish by symmetry, so compute $\iiint 2z\,dV$.

## Solution

$\operatorname{div}\mathbf{F} = 2x + 2y + 2z$. Over the paraboloid the integrals of $x$ and $y$ vanish by symmetry, so
$$\iint_{\partial S} = \iiint_S 2z\,dV = \iint_{\text{disk}}\left[z^2\right]_0^{4 - r^2}dA = \int_0^{2\pi}\int_0^2 (4 - r^2)^2 r\,dr\,d\theta.$$
With $u = 4 - r^2$, this is $2\pi\int_0^4 \frac{u^2}{2}\,du = \pi\cdot\frac{64}{3} = \boxed{\frac{64\pi}{3}}$.
