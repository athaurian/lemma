---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q232"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.10 Sample Test Problem 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q232.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Write the triple iterated integrals for the volume of a sphere of radius $a$ in each case.
(a) Cartesian coordinates
(b) Cylindrical coordinates
(c) Spherical coordinates

## Hint

The sphere is $x^2+y^2+z^2 = a^2$. Solve it for $z$, then for $y$ (or use $r^2 = x^2+y^2$ and $\rho = a$).

## Solution

The sphere is $x^2+y^2+z^2 \le a^2$.

(a) With $z$ innermost: $-\sqrt{a^2-x^2-y^2}\le z\le\sqrt{a^2-x^2-y^2}$, where $(x,y)$ runs over the disk $x^2+y^2\le a^2$:
$$V = \int_{-a}^{a}\int_{-\sqrt{a^2-x^2}}^{\sqrt{a^2-x^2}}\int_{-\sqrt{a^2-x^2-y^2}}^{\sqrt{a^2-x^2-y^2}} dz\,dy\,dx.$$

(b) In cylindrical coordinates the sphere is $r^2+z^2\le a^2$. For $0\le r\le a$ and $0\le\theta\le 2\pi$ the height ranges over $-\sqrt{a^2-r^2}\le z\le\sqrt{a^2-r^2}$:
$$V = \int_0^{2\pi}\int_0^a\int_{-\sqrt{a^2-r^2}}^{\sqrt{a^2-r^2}} r\,dz\,dr\,d\theta.$$

(c) In spherical coordinates $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, the sphere is $0\le\rho\le a$, $0\le\phi\le\pi$, $0\le\theta\le 2\pi$:
$$V = \int_0^{2\pi}\int_0^\pi\int_0^a \rho^2\sin\phi\,d\rho\,d\phi\,d\theta.$$
Each form evaluates to $\frac{4}{3}\pi a^3$.
