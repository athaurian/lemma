---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q169"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.8 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q169.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-22, use spherical coordinates to find the indicated quantity.

Center of mass of a solid hemisphere of radius $a$, if the density is proportional to the distance from the center of the sphere

## Hint

Take the hemisphere $0 \le \phi \le \pi/2$ with density $k\rho$. Symmetry gives $\bar x = \bar y = 0$, and $\bar z$ needs $\iiint z\,dm$ divided by the mass.

## Solution

Place the hemisphere as $0 \le \rho \le a$, $0 \le \phi \le \pi/2$, $0 \le \theta \le 2\pi$, with density $k\rho$. By symmetry $\bar x = \bar y = 0$.

$$M = \int_0^{2\pi}\int_0^{\pi/2}\int_0^a k\rho^3\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi k\cdot\frac{a^4}{4}\cdot 1 = \frac{\pi k a^4}{2}.$$

With $z = \rho\cos\phi$,

$$\iiint z\,dm = \int_0^{2\pi}\int_0^{\pi/2}\int_0^a (\rho\cos\phi)k\rho^3\sin\phi\,d\rho\,d\phi\,d\theta = 2\pi k\cdot\frac{a^5}{5}\cdot\frac{1}{2} = \frac{\pi k a^5}{5}.$$

Hence $\bar z = \frac{\pi k a^5/5}{\pi k a^4/2} = \frac{2a}{5}$ and the center of mass is $\boxed{(0, 0, \frac{2a}{5})}$.
