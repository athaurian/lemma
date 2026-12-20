---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q806
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q806.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

A woman on a dock is pulling in a rope fastened to the bow of a small boat. If the woman's hands are 10 feet higher than the point where the rope is attached to the boat and if she is retrieving the rope at a rate of 2 feet per second, how fast is the boat approaching the dock when 25 feet of rope is still out?

## Hint

The rope, the 10-foot vertical drop, and the horizontal distance from the boat to the dock form a right triangle.

## Solution

Let $L$ be the length of rope still out and $x$ the horizontal distance from the boat to the dock, both in feet. Then
$$x^2 + 10^2 = L^2.$$
Differentiating with respect to time,
$$2x\frac{dx}{dt} = 2L\frac{dL}{dt}, \qquad \frac{dx}{dt} = \frac{L}{x}\frac{dL}{dt}.$$
When $L = 25$, $x = \sqrt{625 - 100} = \sqrt{525} = 5\sqrt{21}$, and $dL/dt = -2$ because the rope is being pulled in:
$$\frac{dx}{dt} = \frac{25}{5\sqrt{21}}(-2) = -\frac{10}{\sqrt{21}} \approx -2.18.$$
The boat is approaching the dock at $\dfrac{10}{\sqrt{21}}$ feet per second, about $2.18$ feet per second.
