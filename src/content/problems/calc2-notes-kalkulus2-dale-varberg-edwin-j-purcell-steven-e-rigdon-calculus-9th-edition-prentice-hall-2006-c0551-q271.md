---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q271"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 29
question_label: "11.1 Exercise 29"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q271.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-32, find the arc length of the given curve.

29. $x = t^2$, $y = (4/3)t^{3/2}$, $z = t$, $0 \le t \le 8$

## Hint

The speed simplifies to $2t + 1$.

## Solution

$x' = 2t$, $y' = 2t^{1/2}$, $z' = 1$, so

$$\text{speed} = \sqrt{4t^2 + 4t + 1} = 2t + 1.$$

Thus $L = \int_0^8(2t + 1)\,dt = \left[t^2 + t\right]_0^8 = 72$.