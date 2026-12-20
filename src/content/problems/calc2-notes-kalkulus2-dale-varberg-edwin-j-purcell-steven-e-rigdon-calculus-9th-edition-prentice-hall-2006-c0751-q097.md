---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q097"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 4
question_label: "14.6 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q097.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, use Gauss's Divergence Theorem to calculate $\displaystyle\iint_{\partial S} \mathbf{F}\cdot\mathbf{n}\,dS$.

$\mathbf{F}(x, y, z) = x^3\mathbf{i} + y^3\mathbf{j} + z^3\mathbf{k}$; $S$ is the hemisphere $0 \le z \le \sqrt{a^2 - x^2 - y^2}$.

## Hint

$\operatorname{div}\mathbf{F} = 3(x^2+y^2+z^2)$. Use spherical coordinates for the hemisphere.

## Solution

$\operatorname{div}\mathbf{F} = 3x^2 + 3y^2 + 3z^2 = 3r^2$. By Gauss's Theorem, in spherical coordinates over the hemisphere,
$$\iint_{\partial S} = \iiint_S 3r^2\,dV = 3\int_0^{2\pi}\int_0^{\pi/2}\int_0^a r^4\sin\phi\,dr\,d\phi\,d\theta = 3\cdot 2\pi\cdot 1\cdot\frac{a^5}{5} = \boxed{\frac{6\pi a^5}{5}}.
