---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "13.7 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Center of mass of that part of the solid sphere $\{(x,y,z): x^2+y^2+z^2\le a^2\}$ that lies in the first octant, assuming that it has constant density

## Hint

By symmetry all three coordinates are equal. In spherical coordinates the octant is $0\le\theta\le\pi/2$, $0\le\phi\le\pi/2$, $0\le\rho\le a$.

## Solution

By symmetry $\bar x=\bar y=\bar z$. The volume is $\frac{1}{8}\cdot\frac{4\pi a^3}{3}=\frac{\pi a^3}{6}$, and in spherical coordinates $$M_z = \int_0^{\pi/2}\int_0^{\pi/2}\int_0^a (\rho\cos\phi)\,\rho^2\sin\phi\,d\rho\,d\phi\,d\theta = \frac{\pi}{2}\cdot\frac{a^4}{4}\cdot\frac{1}{2} = \frac{\pi a^4}{16}.$$ Hence each coordinate is $\frac{\pi a^4/16}{\pi a^3/6}=\frac{3a}{8}$ and the center of mass is $\boxed{\left(\frac{3a}{8},\frac{3a}{8},\frac{3a}{8}\right)}$.
