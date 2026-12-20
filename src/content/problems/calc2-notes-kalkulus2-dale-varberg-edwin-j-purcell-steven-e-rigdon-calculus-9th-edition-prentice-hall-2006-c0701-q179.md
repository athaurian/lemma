---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q179"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 27
question_label: "13.8 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q179.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A homogeneous solid sphere of radius $a$ is centered at the origin. For the section $S$ bounded by the half-planes $\theta = -\alpha$ and $\theta = \alpha$ (like a section of an orange), find each value.

(a) $x$-coordinate of the center of mass
(b) Average distance from the $z$-axis

## Hint

The section has $0 \le \rho \le a$, $0 \le \phi \le \pi$ and $-\alpha \le \theta \le \alpha$. For (a) use $x = \rho\sin\phi\cos\theta$, for (b) the distance from the $z$-axis is $\rho\sin\phi$.

## Solution

The section is $0 \le \rho \le a$, $0 \le \phi \le \pi$, $-\alpha \le \theta \le \alpha$, so its volume is the fraction $\frac{2\alpha}{2\pi}$ of the sphere:

$$V = \int_{-\alpha}^{\alpha}\int_0^{\pi}\int_0^a \rho^2\sin\phi\,d\rho\,d\phi\,d\theta = 2\alpha\cdot 2\cdot\frac{a^3}{3} = \frac{4a^3\alpha}{3}.$$

**(a)** By symmetry about the $xz$-plane, $\bar y = \bar z = 0$. Since $x = \rho\sin\phi\cos\theta$,

$$\iiint x\,dV = \int_{-\alpha}^{\alpha}\int_0^{\pi}\int_0^a \rho^3\sin^2\phi\cos\theta\,d\rho\,d\phi\,d\theta = \frac{a^4}{4}\cdot\frac{\pi}{2}\cdot 2\sin\alpha = \frac{\pi a^4\sin\alpha}{4}.$$

Hence $\bar x = \frac{\pi a^4\sin\alpha/4}{4a^3\alpha/3} = \frac{3\pi a\sin\alpha}{16\alpha}$.

**(b)** The distance from the $z$-axis is $\rho\sin\phi$:

$$\iiint \rho\sin\phi\,dV = \int_{-\alpha}^{\alpha}\int_0^{\pi}\int_0^a \rho^3\sin^2\phi\,d\rho\,d\phi\,d\theta = 2\alpha\cdot\frac{\pi}{2}\cdot\frac{a^4}{4} = \frac{\pi a^4\alpha}{4}.$$

The average is $\frac{\pi a^4\alpha/4}{4a^3\alpha/3} = \frac{3\pi a}{16}$.

So (a) $\bar x = \frac{3\pi a\sin\alpha}{16\alpha}$ and (b) the average distance is $\frac{3\pi a}{16}$.
