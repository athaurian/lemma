---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q093"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 32
question_label: "14.5 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q093.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

Find the center of mass of that part of the sphere $x^2 + y^2 + z^2 = a^2$ between the planes $z = h_1$ and $z = h_2$, where $0 \le h_1 \le h_2 \le a$. Do this by the methods of this section and then compare with Problem 19 of Section 13.6.

## Hint

For a zone of the sphere, $dS = 2\pi a\,dz$ (Archimedes). Then $\iint z\,dS$ is a one-variable integral.

## Solution

By rotational symmetry, $\bar{x} = \bar{y} = 0$. For the zone between $z = h_1$ and $z = h_2$, the surface element is $dS = 2\pi a\,dz$, so the area is
$$A = 2\pi a(h_2 - h_1)$$
and
$$\iint z\,dS = \int_{h_1}^{h_2} z\cdot 2\pi a\,dz = \pi a\left(h_2^2 - h_1^2\right).$$
Therefore
$$\bar{z} = \frac{\pi a(h_2^2 - h_1^2)}{2\pi a(h_2 - h_1)} = \frac{h_1 + h_2}{2},$$
and the center of mass is $\boxed{\left(0, 0, \frac{h_1 + h_2}{2}\right)}$, the midpoint of the zone in height, as expected by symmetry.
