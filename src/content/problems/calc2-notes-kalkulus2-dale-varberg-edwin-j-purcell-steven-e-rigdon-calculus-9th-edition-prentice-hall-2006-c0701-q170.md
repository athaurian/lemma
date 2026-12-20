---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q170"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "13.8 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q170.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

Center of mass of a solid hemisphere of radius $a$, if the density is proportional to the distance from the axis of symmetry

## Hint

The distance from the axis of symmetry is $r = \rho\sin\phi$, so the density is $k\rho\sin\phi$. Again $\bar x = \bar y = 0$.

## Solution

Take the hemisphere $0 \le \rho \le a$, $0 \le \phi \le \pi/2$, $0 \le \theta \le 2\pi$ with density $k\rho\sin\phi$. By symmetry $\bar x = \bar y = 0$.

$$M = \int_0^{2\pi}\int_0^{\pi/2}\int_0^a k\rho^3\sin^2\phi\,d\rho\,d\phi\,d\theta = 2\pi k\cdot\frac{a^4}{4}\cdot\frac{\pi}{4} = \frac{\pi^2 k a^4}{8}.$$

$$\iiint z\,dm = \int_0^{2\pi}\int_0^{\pi/2}\int_0^a (\rho\cos\phi)k\rho^3\sin^2\phi\,d\rho\,d\phi\,d\theta = 2\pi k\cdot\frac{a^5}{5}\cdot\frac{1}{3} = \frac{2\pi k a^5}{15}.$$

Hence $\bar z = \frac{2\pi k a^5/15}{\pi^2 k a^4/8} = \frac{16a}{15\pi}$ and the center of mass is $\boxed{(0, 0, \frac{16a}{15\pi})}$.
