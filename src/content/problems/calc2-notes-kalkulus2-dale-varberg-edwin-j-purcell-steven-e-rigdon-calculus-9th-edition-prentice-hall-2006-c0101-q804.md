---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q804
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q804.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

A student is using a straw to drink from a conical paper cup, whose axis is vertical, at a rate of 3 cubic centimeters per second. If the height of the cup is 10 centimeters and the diameter of its opening is 6 centimeters, how fast is the level of the liquid falling when the depth of the liquid is 5 centimeters?

## Hint

By similar triangles the radius of the liquid surface is $\frac{3}{10}$ of the liquid depth, so the liquid volume depends only on the depth.

## Solution

Let $h$ be the depth of the liquid and $r$ the radius of its surface. The cup has height 10 centimeters and opening radius 3 centimeters, so similar triangles give
$$\frac{r}{h} = \frac{3}{10}, \qquad r = \frac{3h}{10}.$$
The liquid forms a cone, so
$$V = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi\left(\frac{9h^2}{100}\right)h = \frac{3\pi}{100}h^3.$$
Differentiating with respect to time,
$$\frac{dV}{dt} = \frac{9\pi}{100}h^2\frac{dh}{dt}.$$
The student drinks at 3 cubic centimeters per second, so $dV/dt = -3$. At $h = 5$,
$$-3 = \frac{9\pi}{100}(25)\frac{dh}{dt} = \frac{9\pi}{4}\frac{dh}{dt},$$
hence
$$\frac{dh}{dt} = -\frac{12}{9\pi} = -\frac{4}{3\pi} \approx -0.424.$$
The level is falling at $\dfrac{4}{3\pi}$ centimeters per second, about $0.424$ centimeters per second.
