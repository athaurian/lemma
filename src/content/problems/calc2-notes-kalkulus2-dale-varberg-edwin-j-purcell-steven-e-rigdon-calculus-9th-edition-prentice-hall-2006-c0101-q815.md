---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q815
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 15
question_label: '15'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q815.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

A light in a lighthouse 1 kilometer offshore from a straight shoreline is rotating at 2 revolutions per minute. How fast is the beam moving along the shoreline when it passes the point $\frac{1}{2}$ kilometer from the point opposite the lighthouse?

## Hint

If $x$ is the distance along the shore from the point opposite the lighthouse and $\theta$ the angle of the beam, then $x = \tan\theta$ for a lighthouse 1 kilometer offshore.

## Solution

Let $\theta$ be the angle the beam makes with the perpendicular to the shore, measured in radians, and $x$ the distance along the shore from the point opposite the lighthouse, in kilometers. Since the lighthouse is 1 kilometer offshore,
$$\tan\theta = \frac{x}{1} = x, \qquad x = \tan\theta.$$
The light rotates at 2 revolutions per minute, that is
$$\frac{d\theta}{dt} = 2(2\pi) = 4\pi \text{ radians per minute}.$$
Differentiating $x = \tan\theta$,
$$\frac{dx}{dt} = \sec^2\theta\,\frac{d\theta}{dt}.$$
When $x = \frac{1}{2}$, $\tan\theta = \frac{1}{2}$ and $\sec^2\theta = 1 + \frac{1}{4} = \frac{5}{4}$, so
$$\frac{dx}{dt} = \frac{5}{4}(4\pi) = 5\pi \approx 15.71.$$
The beam is moving along the shoreline at $5\pi$ kilometers per minute, about $15.71$ kilometers per minute.
