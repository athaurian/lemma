---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 22
question_label: "3.9 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q115.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 217)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A ball is thrown upward from the surface of a planet where the acceleration of gravity is $k$ (a negative constant) feet per second per second. If the initial velocity is $v_0$, show that the maximum height is $-v_0^2/2k$.

## Hint

Integrate $a = k$ with $v(0) = v_0$ and $s(0) = 0$; set $v = 0$.

## Solution

With $a = k$ (constant), $v(0) = v_0$ and $s(0) = 0$:
$$v = kt + v_0, \qquad s = \frac{k t^2}{2} + v_0 t.$$
The ball reaches its highest point when $v = 0$, i.e. $t = -v_0/k$ (positive because $k < 0$ and $v_0 > 0$). Then
$$s = \frac{k}{2}\cdot\frac{v_0^2}{k^2} + v_0\left(-\frac{v_0}{k}\right) = \frac{v_0^2}{2k} - \frac{v_0^2}{k} = -\frac{v_0^2}{2k}.$$
Since $k < 0$, this is positive, as a height must be.
