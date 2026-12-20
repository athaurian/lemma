---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q313"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps112"
question_number: 23
question_label: "11.2 Exercise 23"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q313.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 574)"
rubric_files: []
has_diagram: false
---

## Problem

23. Julie, flying in a wind blowing $40$ miles per hour due south, discovers that she is heading due east when she points her airplane in the direction N $60^\circ$ E. Find the airspeed (speed in still air) of the plane.

## Hint

The air velocity plus the wind must point east, so the north components cancel.

## Solution

The air velocity is $v\langle \sin 60^\circ, \cos 60^\circ\rangle = v\langle \sqrt3/2, 1/2\rangle$ and the wind is $\langle 0, -40\rangle$. The ground velocity is east, so its north component is zero:

$$\frac{v}{2} - 40 = 0 \quad\Longrightarrow\quad v = 80 \text{ mph}.$$

The ground speed is then $80\cdot\frac{\sqrt3}{2} \approx 69.3$ mph eastward.
