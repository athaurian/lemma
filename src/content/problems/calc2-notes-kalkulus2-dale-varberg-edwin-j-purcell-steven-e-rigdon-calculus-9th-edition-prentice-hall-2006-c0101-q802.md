---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q802
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q802.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

Assuming that a soap bubble retains its spherical shape as it expands, how fast is its radius increasing when its radius is 3 inches if air is blown into it at a rate of 3 cubic inches per second?

## Hint

The volume of a sphere is $V = \frac{4}{3}\pi r^3$. Differentiate with respect to time and substitute the given values.

## Solution

For a sphere, $V = \frac{4}{3}\pi r^3$, so
$$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}.$$
Substituting $dV/dt = 3$ cubic inches per second and $r = 3$ inches,
$$3 = 4\pi(3)^2\frac{dr}{dt} = 36\pi\frac{dr}{dt},$$
so
$$\frac{dr}{dt} = \frac{3}{36\pi} = \frac{1}{12\pi} \approx 0.0265.$$
The radius is increasing at $\dfrac{1}{12\pi}$ inches per second, about $0.0265$ inches per second.
