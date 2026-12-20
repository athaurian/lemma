---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q816
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 16
question_label: '16'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q816.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

An aircraft spotter observes a plane flying at a constant altitude of 4000 feet toward a point directly above her head. She notes that when the angle of elevation is $\frac{1}{2}$ radian it is increasing at a rate of $\frac{1}{10}$ radian per second. What is the speed of the airplane?

## Hint

With $x$ the horizontal distance from the spotter to the plane, $\tan\theta = \frac{4000}{x}$, so $x = 4000\cot\theta$.

## Solution

Let $\theta$ be the angle of elevation and $x$ the horizontal distance from the spotter to the plane, in feet. Since the altitude is 4000 feet,
$$\tan\theta = \frac{4000}{x}, \qquad x = 4000\cot\theta.$$
Differentiating with respect to time,
$$\frac{dx}{dt} = -4000\csc^2\theta\,\frac{d\theta}{dt}.$$
With $\theta = \frac{1}{2}$ radian and $d\theta/dt = \frac{1}{10}$ radian per second, the speed is
$$\left|\frac{dx}{dt}\right| = 4000\csc^2\left(\frac{1}{2}\right)\left(\frac{1}{10}\right) = 400\csc^2\left(\frac{1}{2}\right) \approx 1740.$$
The airplane is flying at about 1740 feet per second, roughly 1187 miles per hour.
