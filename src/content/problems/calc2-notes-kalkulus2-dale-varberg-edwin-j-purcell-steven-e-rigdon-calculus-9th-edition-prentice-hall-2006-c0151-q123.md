---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q123
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 37
question_label: '37'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q123.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

A trough 12 feet long has a cross section in the form of an isosceles triangle (with base at the top) 4 feet deep and 6 feet across. If water is filling the trough at the rate of 9 cubic feet per minute, how fast is the water level rising when the water is 3 feet deep?

## Hint

Express the volume of water as a function of the depth $h$ alone, using similar triangles to get the surface width, then differentiate with respect to $t$.

## Solution

Let $h$ be the water depth and $w$ the width of the water surface. By similar triangles, $\dfrac{w}{6}=\dfrac{h}{4}$, so $w=\dfrac{3h}{2}$.

The water cross-section is a triangle of area

$$A=\frac{1}{2}wh=\frac{1}{2}\cdot\frac{3h}{2}\cdot h=\frac{3h^2}{4},$$

so the volume of water is

$$V=12A=9h^2 .$$

Differentiating with respect to $t$:

$$\frac{dV}{dt}=18h\,\frac{dh}{dt}.$$

With $\dfrac{dV}{dt}=9$ and $h=3$:

$$9=18(3)\frac{dh}{dt}\ \Longrightarrow\ \frac{dh}{dt}=\boxed{\frac{1}{6}\ \text{foot per minute}}.$$
