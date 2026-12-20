---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q167"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "13.8 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q167.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

Mass of the solid inside the sphere $\rho = b$ and outside the sphere $\rho = a$ $(a < b)$ if the density is proportional to the distance from the origin

## Hint

The density is $k\rho$, so the mass is $\iiint k\rho\,dV$ with $a \le \rho \le b$, $0 \le \phi \le \pi$, $0 \le \theta \le 2\pi$.

## Solution

Take the density to be $k\rho$. In spherical coordinates $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$, so

$$M = \iiint k\rho\,dV = k\int_0^{2\pi}\int_0^{\pi}\int_a^b \rho^3\sin\phi\,d\rho\,d\phi\,d\theta = k\cdot 2\pi\cdot 2\cdot\frac{b^4 - a^4}{4} = \boxed{\pi k(b^4 - a^4)}.$$
