---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q361
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.3"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps23
question_number: 61
question_label: '61'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q361.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 123 / book p. 114)"
has_diagram: false
---

## Problem

The radius of a spherical watermelon is growing at a constant rate of $2$ centimeters per week. The thickness of the rind is always one-tenth of the radius. How fast is the volume of the rind growing at the end of the fifth week? Assume that the radius is initially $0$.

## Hint

The rind volume is the difference of two spheres, $V = \frac{4}{3}\pi r^3 - \frac{4}{3}\pi(9r/10)^3$. Differentiate with $dr/dt = 2$.

## Solution

After $t$ weeks the radius is $r = 2t$ centimeters, so at the end of the fifth week $r = 10$. The rind is the shell between radii $9r/10$ and $r$, so

$$V = \frac{4}{3}\pi\left[r^3 - \left(\frac{9r}{10}\right)^3\right] = \frac{4}{3}\pi \cdot \frac{271}{1000}r^3.$$

Differentiating with respect to $t$, using $\dfrac{dr}{dt} = 2$:

$$\frac{dV}{dt} = \frac{4}{3}\pi \cdot \frac{271}{1000} \cdot 3r^2 \cdot 2 = \frac{2168}{1000}\pi r^2 = 2.168\pi r^2.$$

At $r = 10$:

$$\frac{dV}{dt} = 2.168\pi(100) = 216.8\pi \approx 681 \text{ cubic centimeters per week}.$$
