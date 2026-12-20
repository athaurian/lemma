---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q312"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 32
question_label: "5.1 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q312.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Follow the directions of Problem 31 if $v(t) = \frac{1}{2} + \sin 2t$ and the interval is $0 \le t \le 3\pi/2$.

## Hint

$v = 0$ where $\sin 2t = -\frac12$, at $t = \frac{7\pi}{12}$ and $\frac{11\pi}{12}$. Use $s(t) = \frac{t}{2}-\frac{\cos 2t}{2}$.

## Solution

Take $s(t) = \frac{t}{2}-\frac{\cos 2t}{2}$. On $\left[0,\frac{3\pi}{2}\right]$, $v(t) = \frac12+\sin 2t$ vanishes at $t = \frac{7\pi}{12}$ and $t = \frac{11\pi}{12}$, so
$$s(0) = -\frac12,\quad s\left(\frac{7\pi}{12}\right) = \frac{7\pi}{24}+\frac{\sqrt3}{4},\quad s\left(\frac{11\pi}{12}\right) = \frac{11\pi}{24}-\frac{\sqrt3}{4},\quad s\left(\frac{3\pi}{2}\right) = \frac{3\pi}{4}+\frac12.$$
Displacement:
$$s\left(\frac{3\pi}{2}\right)-s(0) = \boxed{\frac{3\pi}{4}+1}\approx 3.36.$$
Total distance is the sum of the absolute piecewise changes:
$$\left(\frac{7\pi}{24}+\frac{\sqrt3}{4}+\frac12\right)+\left(\frac{\sqrt3}{2}-\frac{\pi}{6}\right)+\left(\frac{7\pi}{24}+\frac12+\frac{\sqrt3}{4}\right) = \boxed{\frac{5\pi}{12}+\sqrt3+1}\approx 4.04.$$
