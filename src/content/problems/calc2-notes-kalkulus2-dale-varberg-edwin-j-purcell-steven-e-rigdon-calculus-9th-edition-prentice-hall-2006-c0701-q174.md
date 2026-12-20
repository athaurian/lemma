---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q174"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "13.8 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q174.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

$$\int_{-3}^{3}\int_{-\sqrt{9-x^2}}^{\sqrt{9-x^2}}\int_{-\sqrt{9-x^2-z^2}}^{\sqrt{9-x^2-z^2}} (x^2 + y^2 + z^2)^{3/2}\,dy\,dz\,dx$$

## Hint

The limits describe the ball of radius $3$, and $(x^2+y^2+z^2)^{3/2} = \rho^3$.

## Solution

The outer two limits give the disk of radius $3$ in the $xz$-plane and the inner limits give the matching $y$-range, so the region is the ball $\rho \le 3$. Since $(x^2+y^2+z^2)^{3/2} = \rho^3$ and $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$,

$$\iiint \rho^3\,dV = \int_0^{2\pi}\int_0^{\pi}\int_0^3 \rho^5\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot 2\cdot\frac{729}{6} = \boxed{486\pi}.$$
