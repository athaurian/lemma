---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q810
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 10
question_label: '10'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q810.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

A child is flying a kite. If the kite is 90 feet above the child's hand level and the wind is blowing it on a horizontal course at 5 feet per second, how fast is the child paying out cord when 150 feet of cord is out? (Assume that the cord remains straight from hand to kite, actually an unrealistic assumption.)

## Hint

The cord, the 90-foot height, and the horizontal distance flown by the kite form a right triangle.

## Solution

Let $L$ be the length of cord out and $x$ the horizontal distance from the child to the kite, both in feet. Then
$$L^2 = x^2 + 90^2.$$
Differentiating with respect to time,
$$2L\frac{dL}{dt} = 2x\frac{dx}{dt}, \qquad \frac{dL}{dt} = \frac{x}{L}\frac{dx}{dt}.$$
When $L = 150$, $x = \sqrt{150^2 - 90^2} = \sqrt{14400} = 120$, and $dx/dt = 5$:
$$\frac{dL}{dt} = \frac{120}{150}(5) = 4.$$
The child is paying out cord at 4 feet per second.
