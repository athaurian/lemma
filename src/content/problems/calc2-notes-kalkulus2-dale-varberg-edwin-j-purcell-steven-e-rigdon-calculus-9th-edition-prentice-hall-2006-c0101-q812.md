---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q812
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 12
question_label: '12'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q812.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

A particle $P$ is moving along the graph of $y = \sqrt{x^2 - 4}$, $x \ge 2$, so that the $x$-coordinate of $P$ is increasing at the rate of 5 units per second. How fast is the $y$-coordinate of $P$ increasing when $x = 3$?

## Hint

Differentiate $y$ with respect to time $t$ using the Chain Rule.

## Solution

Since $y = \sqrt{x^2 - 4}$, the Chain Rule gives
$$\frac{dy}{dt} = \frac{x}{\sqrt{x^2 - 4}}\frac{dx}{dt}.$$
When $x = 3$, $\sqrt{x^2 - 4} = \sqrt{5}$, and $dx/dt = 5$, so
$$\frac{dy}{dt} = \frac{3}{\sqrt{5}}(5) = \frac{15}{\sqrt{5}} = 3\sqrt{5} \approx 6.71.$$
The $y$-coordinate is increasing at $3\sqrt{5}$ units per second, about $6.71$ units per second.
