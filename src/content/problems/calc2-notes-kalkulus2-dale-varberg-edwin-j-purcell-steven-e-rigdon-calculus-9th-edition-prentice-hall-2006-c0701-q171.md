---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q171"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "13.8 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q171.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

Moment of inertia of the solid of Problem 18 with respect to its axis of symmetry

## Hint

The moment of inertia about the $z$-axis is $\iiint r^2\,dm$ with $r = \rho\sin\phi$ and the density of Problem 18, $k\rho\sin\phi$.

## Solution

From Problem 18 the solid is the hemisphere $0 \le \rho \le a$, $0 \le \phi \le \pi/2$ with density $k\rho\sin\phi$. Its distance from the axis of symmetry is $r = \rho\sin\phi$, so

$$I_z = \iiint r^2\,dm = \int_0^{2\pi}\int_0^{\pi/2}\int_0^a (\rho\sin\phi)^2\,(k\rho\sin\phi)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta.$$

$$= 2\pi k\int_0^a \rho^5\,d\rho\int_0^{\pi/2}\sin^4\phi\,d\phi = 2\pi k\cdot\frac{a^6}{6}\cdot\frac{3\pi}{16} = \boxed{\frac{\pi^2 k a^6}{16}}.$$
