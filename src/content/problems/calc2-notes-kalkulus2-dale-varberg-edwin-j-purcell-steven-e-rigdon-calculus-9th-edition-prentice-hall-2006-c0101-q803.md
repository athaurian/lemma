---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q803
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q803.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 149 / book p. 140)"
has_diagram: false
---

## Problem

An airplane, flying horizontally at an altitude of 1 mile, passes directly over an observer. If the constant speed of the airplane is 400 miles per hour, how fast is its distance from the observer increasing 45 seconds later? Hint: Note that in 45 seconds $\left(\frac{3}{4}\cdot\frac{1}{60} = \frac{1}{80}\text{ hour}\right)$, the airplane goes 5 miles.

## Hint

Let $x$ be the horizontal distance from the observer to the airplane and write the line-of-sight distance as $D = \sqrt{x^2 + 1}$.

## Solution

Let $x$ be the horizontal distance the airplane has flown past the observer and $D$ its distance from the observer, both in miles. The altitude is 1 mile, so
$$D^2 = x^2 + 1.$$
Differentiating with respect to time,
$$2D\frac{dD}{dt} = 2x\frac{dx}{dt}, \qquad \frac{dD}{dt} = \frac{x}{D}\frac{dx}{dt}.$$
In 45 seconds, which is $\frac{1}{80}$ of an hour, the airplane travels $400\cdot\frac{1}{80} = 5$ miles, so $x = 5$ and $D = \sqrt{26}$. With $dx/dt = 400$ miles per hour,
$$\frac{dD}{dt} = \frac{5}{\sqrt{26}}(400) = \frac{2000}{\sqrt{26}} \approx 392.2.$$
The distance is increasing at about $392.2$ miles per hour.
