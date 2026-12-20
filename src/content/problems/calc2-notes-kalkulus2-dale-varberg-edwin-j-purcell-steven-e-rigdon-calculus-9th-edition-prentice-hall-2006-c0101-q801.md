---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q801
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q801.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

Each edge of a variable cube is increasing at a rate of 3 inches per second. How fast is the volume of the cube increasing when an edge is 12 inches long?

## Hint

Relate the volume of a cube to its edge length, then differentiate with respect to time by the Chain Rule.

## Solution

Let $s$ be the edge length and $V$ the volume, so $V = s^3$. Differentiating both sides with respect to time $t$,
$$\frac{dV}{dt} = 3s^2\frac{ds}{dt}.$$
At the moment when $s = 12$ inches and $ds/dt = 3$ inches per second,
$$\frac{dV}{dt} = 3(12)^2(3) = 1296.$$
The volume is increasing at $1296$ cubic inches per second.
