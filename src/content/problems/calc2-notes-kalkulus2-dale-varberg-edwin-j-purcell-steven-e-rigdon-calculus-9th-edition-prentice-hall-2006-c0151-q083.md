---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q083
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-concepts
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'True'
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

If water is being pumped into a spherical tank of fixed radius at a rate of 3 gallons per second, the height of the water in the tank will increase more and more rapidly as the tank nears being full.

## Hint

Express the volume of water as a function of its depth $h$ and differentiate.

## Solution

For a sphere of radius $R$ and water depth $h$, $V = \pi h^2\left(R - \frac{h}{3}\right)$, so
$$\frac{dV}{dh} = \pi h(2R - h).$$
With $\frac{dV}{dt} = 3$,
$$\frac{dh}{dt} = \frac{3}{\pi h(2R - h)}.$$
As the tank fills, $h \to 2R$, so $h(2R - h) \to 0$ and $\frac{dh}{dt} \to \infty$, that is, the height rises more and more rapidly. The assertion is true.

$$\boxed{\text{True}}$$
