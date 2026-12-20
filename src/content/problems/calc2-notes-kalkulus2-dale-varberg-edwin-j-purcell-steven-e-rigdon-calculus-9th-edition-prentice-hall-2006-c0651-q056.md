---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q056"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 56
question_label: "12.6 Exercise 20"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q056.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

20. Sand is pouring onto a conical pile in such a way that at a certain instant the height is 100 inches and increasing at 3 inches per minute and the base radius is 40 inches and increasing at 2 inches per minute. How fast is the volume increasing at that instant?

## Hint

The volume of a cone is $V=\frac{1}{3}\pi r^{2}h$. Differentiate with respect to $t$ and substitute the given values.

## Solution

For a cone,
$$V=\frac{1}{3}\pi r^{2}h,\qquad \frac{dV}{dt}=\frac{\pi}{3}\left(2rh\frac{dr}{dt}+r^{2}\frac{dh}{dt}\right).$$
With $r=40$, $h=100$, $dr/dt=2$, and $dh/dt=3$,
$$\frac{dV}{dt}=\frac{\pi}{3}\left(2(40)(100)(2)+40^{2}(3)\right)=\frac{\pi}{3}(16000+4800)=\frac{20800\pi}{3}\approx 21782\ \text{in}^{3}/\text{min}.$$