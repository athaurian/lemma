---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q808
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 8
question_label: '8'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q808.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

We assume that an oil spill is being cleaned up by deploying bacteria that consume the oil at 4 cubic feet per hour. The oil spill itself is modeled in the form of a very thin cylinder whose height is the thickness of the oil slick. When the thickness of the slick is 0.001 foot, the cylinder is 500 feet in diameter. If the height is decreasing at 0.0005 foot per hour, at what rate is the area of the slick changing?

## Hint

Write the volume as $V = Ah$, where $A$ is the area of the slick and $h$ its thickness, then differentiate with respect to time.

## Solution

The slick is a cylinder, so its volume is
$$V = Ah,$$
where $A$ is the area of the slick and $h$ is the thickness. Differentiating with respect to time,
$$\frac{dV}{dt} = \frac{dA}{dt}\,h + A\frac{dh}{dt}.$$
At the given instant, $h = 0.001$ foot, the diameter is 500 feet so $A = \pi(250)^2 = 62500\pi$ square feet, $dh/dt = -0.0005$ foot per hour, and $dV/dt = -4$ cubic feet per hour because bacteria consume the oil at 4 cubic feet per hour. Substituting,
$$-4 = 0.001\frac{dA}{dt} + 62500\pi(-0.0005) = 0.001\frac{dA}{dt} - 31.25\pi.$$
Therefore
$$\frac{dA}{dt} = \frac{31.25\pi - 4}{0.001} = 31250\pi - 4000 \approx 94174.8.$$
The area of the slick is increasing at $31250\pi - 4000$ square feet per hour, about $94175$ square feet per hour.
