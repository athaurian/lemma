---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q157"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.8 Exercise 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q157.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the integral which is given in cylindrical or spherical coordinates, and describe the region $R$ of integration.

$$\int_0^{\pi}\int_0^{2\pi}\int_0^a \rho^2\sin\phi\,d\rho\,d\theta\,d\phi$$

## Hint

The integrand $\rho^2\sin\phi$ is exactly the spherical volume element factor, and the limits cover a full ball.

## Solution

$$\int_0^{\pi}\int_0^{2\pi}\int_0^a \rho^2\sin\phi\,d\rho\,d\theta\,d\phi = \frac{a^3}{3}\cdot 2\pi\cdot\int_0^{\pi}\sin\phi\,d\phi = \frac{a^3}{3}\cdot 2\pi\cdot 2 = \boxed{\frac{4\pi a^3}{3}}.$$

The region is the ball $R = \{(\rho,\phi,\theta): 0 \le \rho \le a,\ 0 \le \phi \le \pi,\ 0 \le \theta \le 2\pi\}$ of radius $a$, and the integral is its volume.
