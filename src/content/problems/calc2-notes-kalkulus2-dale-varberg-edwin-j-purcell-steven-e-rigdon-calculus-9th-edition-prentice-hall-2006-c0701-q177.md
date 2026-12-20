---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q177"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 25
question_label: "13.8 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q177.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For a solid sphere of radius $a$, find each average distance.

(a) From its center
(b) From a diameter
(c) From a point on its boundary (consider $\rho = 2a\cos\phi$)

## Hint

Average = (1/V)$\iiint$ (distance) $dV$ with $V = \frac{4\pi a^3}{3}$. For (c) place the boundary point at the origin and use the sphere $\rho = 2a\cos\phi$.

## Solution

In each part the average is $\frac{1}{V}\iiint (\text{distance})\,dV$ with $V = \frac{4\pi a^3}{3}$ and $dV = \rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

**(a)** The distance from the center is $\rho$:

$$\frac{1}{V}\int_0^{2\pi}\int_0^{\pi}\int_0^a \rho^3\sin\phi\,d\rho\,d\phi\,d\theta = \frac{3}{4\pi a^3}\cdot 4\pi\cdot\frac{a^4}{4} = \frac{3a}{4}.$$

**(b)** The distance from a diameter (the $z$-axis) is $\rho\sin\phi$:

$$\frac{1}{V}\int_0^{2\pi}\int_0^{\pi}\int_0^a \rho^3\sin^2\phi\,d\rho\,d\phi\,d\theta = \frac{3}{4\pi a^3}\cdot 2\pi\cdot\frac{a^4}{4}\cdot\frac{\pi}{2} = \frac{3\pi a}{16}.$$

**(c)** Put the boundary point at the origin. The sphere is $\rho = 2a\cos\phi$, $0 \le \phi \le \frac{\pi}{2}$, and the distance from the origin is $\rho$:

$$\frac{1}{V}\int_0^{2\pi}\int_0^{\pi/2}\int_0^{2a\cos\phi} \rho^3\sin\phi\,d\rho\,d\phi\,d\theta = \frac{3}{4\pi a^3}\cdot 2\pi\cdot 4a^4\int_0^{\pi/2}\cos^4\phi\sin\phi\,d\phi = \frac{3}{4\pi a^3}\cdot 2\pi\cdot 4a^4\cdot\frac{1}{5} = \frac{6a}{5}.$$
