---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q818
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.8"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps28
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q818.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 150 / book p. 141)"
has_diagram: false
---

## Problem

The vertex angle $\theta$ opposite the base of an isosceles triangle with equal sides of length 100 centimeters is increasing at $\frac{1}{10}$ radian per minute. How fast is the area of the triangle increasing when the vertex angle measures $\pi/6$ radians? Hint: $A = \frac{1}{2}ab\sin\theta$.

## Hint

Both equal sides measure 100 centimeters, so the area is $A = 5000\sin\theta$.

## Solution

The two equal sides are $a = b = 100$, so
$$A = \frac{1}{2}(100)(100)\sin\theta = 5000\sin\theta.$$
Differentiating with respect to time,
$$\frac{dA}{dt} = 5000\cos\theta\,\frac{d\theta}{dt} = 5000\cos\theta\left(\frac{1}{10}\right) = 500\cos\theta.$$
When $\theta = \pi/6$, $\cos\theta = \frac{\sqrt{3}}{2}$, so
$$\frac{dA}{dt} = 500\left(\frac{\sqrt{3}}{2}\right) = 250\sqrt{3} \approx 433.0.$$
The area is increasing at $250\sqrt{3}$ square centimeters per minute, about $433.0$ square centimeters per minute.
