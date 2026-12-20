---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q821
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q821.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
references:
- kind: figure
  label: "Figure 12"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 150
  excerpt: '(See Figure 12.)'
has_diagram: false
---

## Problem

Water is leaking out the bottom of a hemispherical tank of radius 8 feet at a rate of 2 cubic feet per hour. The tank was full at a certain time. How fast is the water level changing when its height $h$ is 3 feet? Note: The volume of a segment of height $h$ in a hemisphere of radius $r$ is $\pi h^2[r - (h/3)]$. (See Figure 12.)

## Hint

Differentiate the given volume formula with respect to $h$ and use the Chain Rule with the known leak rate.

## Solution

With $r = 8$, the volume of water of height $h$ is
$$V = \pi h^2\left(8 - \frac{h}{3}\right) = 8\pi h^2 - \frac{\pi}{3}h^3.$$
Differentiating with respect to $h$,
$$\frac{dV}{dh} = 16\pi h - \pi h^2 = \pi h(16 - h).$$
At $h = 3$, $\dfrac{dV}{dh} = \pi(3)(13) = 39\pi$ square feet. Since water leaks out at 2 cubic feet per hour, $\dfrac{dV}{dt} = -2$, and the Chain Rule gives
$$\frac{dV}{dt} = \frac{dV}{dh}\frac{dh}{dt}, \qquad -2 = 39\pi\frac{dh}{dt}, \qquad \frac{dh}{dt} = -\frac{2}{39\pi} \approx -0.0163.$$
The water level is falling at $\dfrac{2}{39\pi}$ feet per hour, about $0.0163$ feet per hour.
