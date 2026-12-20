---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q168"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "13.8 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q168.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

Mass of a solid inside a sphere of radius $2a$ and outside a circular cylinder of radius $a$ whose axis is a diameter of the sphere, if the density is proportional to the square of the distance from the center of the sphere

## Hint

Put the sphere at the origin and the cylinder's axis along the $z$-axis. Then the cylinder is $r = \rho\sin\phi = a$ and the sphere is $\rho = 2a$, so $\phi$ runs from $\pi/6$ to $5\pi/6$.

## Solution

Place the sphere at the origin and the cylinder's axis along the $z$-axis. The density is $k\rho^2$. The sphere is $\rho = 2a$ and the cylinder is $\rho\sin\phi = a$. On the sphere, the cylinder meets it where $\sin\phi = \frac{1}{2}$, that is, $\phi = \pi/6$ and $\phi = 5\pi/6$. Outside the cylinder means $\rho\sin\phi \ge a$, so $\pi/6 \le \phi \le 5\pi/6$ with $0 \le \rho \le 2a$:

$$M = k\int_0^{2\pi}\int_{\pi/6}^{5\pi/6}\int_0^{2a} \rho^4\sin\phi\,d\rho\,d\phi\,d\theta = k\cdot 2\pi\cdot\frac{(2a)^5}{5}\cdot\int_{\pi/6}^{5\pi/6}\sin\phi\,d\phi.$$

Since $\int_{\pi/6}^{5\pi/6}\sin\phi\,d\phi = 2\cos\frac{\pi}{6} = \sqrt{3}$,

$$M = k\cdot 2\pi\cdot\frac{32a^5}{5}\cdot\sqrt{3} = \boxed{\frac{64\sqrt{3}\pi k a^5}{5}}.$$
