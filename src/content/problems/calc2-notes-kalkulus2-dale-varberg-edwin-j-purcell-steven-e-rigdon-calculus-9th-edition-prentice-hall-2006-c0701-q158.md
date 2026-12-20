---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 6
question_label: "13.8 Exercise 6"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q158.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the integral which is given in cylindrical or spherical coordinates, and describe the region $R$ of integration.

$$\int_0^{\pi/2}\int_0^{\pi/2}\int_0^a \rho^2\cos^2\phi\sin\phi\,d\rho\,d\theta\,d\phi$$

## Hint

Integrate $\rho$ first, then use $\int\cos^2\phi\sin\phi\,d\phi$ with the substitution $u = \cos\phi$.

## Solution

$$\int_0^{\pi/2}\int_0^{\pi/2}\int_0^a \rho^2\cos^2\phi\sin\phi\,d\rho\,d\theta\,d\phi = \frac{a^3}{3}\cdot\frac{\pi}{2}\cdot\int_0^{\pi/2}\cos^2\phi\sin\phi\,d\phi.$$

With $u = \cos\phi$, $\int_0^{\pi/2}\cos^2\phi\sin\phi\,d\phi = \int_0^1 u^2\,du = \frac{1}{3}$. Hence the integral is $\frac{a^3}{3}\cdot\frac{\pi}{2}\cdot\frac{1}{3} = \boxed{\frac{\pi a^3}{18}}$.

The region is the part of the ball of radius $a$ in the first octant, $0 \le \rho \le a$, $0 \le \phi \le \pi/2$, $0 \le \theta \le \pi/2$ (one eighth of the ball).
