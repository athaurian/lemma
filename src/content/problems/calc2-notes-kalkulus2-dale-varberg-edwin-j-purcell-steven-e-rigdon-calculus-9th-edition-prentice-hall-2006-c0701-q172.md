---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q172"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "13.8 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q172.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

Volume of the solid within the sphere $x^2 + y^2 + z^2 = 16$, outside the cone $z = \sqrt{x^2 + y^2}$, and above the $xy$-plane

## Hint

The cone is $\phi = \pi/4$ and the sphere is $\rho = 4$. "Outside the cone" means $0 \le \phi \le \pi/4$, and "above the $xy$-plane" keeps $z \ge 0$.

## Solution

In spherical coordinates the sphere is $\rho = 4$ and the cone $z = \sqrt{x^2+y^2}$ is $\phi = \pi/4$. The solid above the $xy$-plane and outside the cone is $0 \le \rho \le 4$, $0 \le \phi \le \pi/4$, $0 \le \theta \le 2\pi$:

$$V = \int_0^{2\pi}\int_0^{\pi/4}\int_0^4 \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi\cdot\frac{64}{3}\cdot\left(1 - \frac{\sqrt{2}}{2}\right) = \boxed{\frac{64\pi(2 - \sqrt{2})}{3}}.$$
