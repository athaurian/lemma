---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q820
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q820.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
references:
- kind: figure
  label: "Figure 11"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 150
  excerpt: '(Figure 11)'
has_diagram: false
---

## Problem

Water is pumped at a uniform rate of 2 liters (1 liter = 1000 cubic centimeters) per minute into a tank shaped like a frustum of a right circular cone. The tank has altitude 80 centimeters and lower and upper radii of 20 and 40 centimeters, respectively (Figure 11). How fast is the water level rising when the depth of the water is 30 centimeters? Note: The volume, $V$, of a frustum of a right circular cone of altitude $h$ and lower and upper radii $a$ and $b$ is $V = \frac{1}{3}\pi h\cdot(a^2 + ab + b^2)$.

## Hint

At water depth $h$ the water surface radius is $b = 20 + \frac{h}{4}$, and the given formula expresses the water volume as a function of $h$.

## Solution

The radius of the tank grows linearly from 20 centimeters at the bottom to 40 centimeters at the top over an altitude of 80 centimeters, so at height $h$ above the bottom the radius is
$$b = 20 + \frac{20}{80}h = 20 + \frac{h}{4}.$$
The water in the tank is a frustum of altitude $h$ with lower radius $a = 20$ and upper radius $b = 20 + \frac{h}{4}$, so
$$V = \frac{1}{3}\pi h\left(20^2 + 20b + b^2\right) = \frac{1}{3}\pi h\left(1200 + 15h + \frac{h^2}{16}\right).$$
Differentiating with respect to $h$,
$$\frac{dV}{dh} = \frac{\pi}{3}\left(1200 + 30h + \frac{3h^2}{16}\right).$$
At $h = 30$,
$$\frac{dV}{dh} = \frac{\pi}{3}\left(1200 + 900 + 168.75\right) = \frac{\pi}{3}(2268.75) = 756.25\pi.$$
Water enters at 2 liters per minute, that is 2000 cubic centimeters per minute, so
$$\frac{dh}{dt} = \frac{2000}{756.25\pi} = \frac{320}{121\pi} \approx 0.842.$$
The water level is rising at $\dfrac{320}{121\pi}$ centimeters per minute, about $0.842$ centimeters per minute.
