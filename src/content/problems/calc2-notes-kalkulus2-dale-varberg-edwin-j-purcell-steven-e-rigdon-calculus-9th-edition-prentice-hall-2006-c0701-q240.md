---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q240"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.10 Sample Test Problem 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q240.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 738)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the mass of the solid between the spheres $x^2+y^2+z^2 = 1$ and $x^2+y^2+z^2 = 9$ if the density is proportional to the distance from the origin.

## Hint

With $\delta = k\rho$ in spherical coordinates, $dm = k\rho\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

## Solution

Let $\delta = k\rho$ with $\rho$ the distance from the origin. In spherical coordinates $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ and $1\le\rho\le 3$:
$$m = \int_0^{2\pi}\int_0^\pi\int_1^3 k\rho\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = k(2\pi)(2)\left[\frac{\rho^4}{4}\right]_1^3 = 4\pi k\cdot\frac{81-1}{4} = \boxed{80\pi k}$$
