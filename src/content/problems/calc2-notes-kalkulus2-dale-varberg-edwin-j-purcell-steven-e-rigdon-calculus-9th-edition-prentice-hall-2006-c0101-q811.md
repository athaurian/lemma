---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q811
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 11
question_label: '11'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q811.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
references:
- kind: figure
  label: "Figure 10"
  source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
  page: 150
  excerpt: '(see Figure 10)'
has_diagram: false
---

## Problem

A rectangular swimming pool is 40 feet long, 20 feet wide, 8 feet deep at the deep end, and 3 feet deep at the shallow end (see Figure 10). If the pool is filled by pumping water into it at the rate of 40 cubic feet per minute, how fast is the water level rising when it is 3 feet deep at the deep end?

## Hint

The bottom drops 5 feet over the 40-foot length, so when the water is $h$ feet deep at the deep end it covers only the first $8h$ feet of the pool.

## Solution

The depth of the pool at a distance $x$ feet from the deep end is $8 - \frac{5}{40}x = 8 - \frac{x}{8}$, since it goes from 8 feet to 3 feet over 40 feet.

Suppose the water is $h$ feet deep at the deep end. The water surface is horizontal, so it reaches the point where the pool depth equals $h$, that is,
$$8 - \frac{x}{8} = h, \qquad x = 8h.$$
This holds while $h \le 5$. The water then forms a wedge whose cross-section along the length is a triangle with base $8h$ and height $h$, so
$$V = 20 \cdot \frac{1}{2}(8h)(h) = 80h^2.$$
Differentiating with respect to time,
$$\frac{dV}{dt} = 160h\frac{dh}{dt}.$$
With $dV/dt = 40$ cubic feet per minute and $h = 3$ feet,
$$40 = 160(3)\frac{dh}{dt} = 480\frac{dh}{dt}, \qquad \frac{dh}{dt} = \frac{1}{12}.$$
The water level is rising at $\dfrac{1}{12}$ foot per minute, about $0.0833$ feet per minute.
