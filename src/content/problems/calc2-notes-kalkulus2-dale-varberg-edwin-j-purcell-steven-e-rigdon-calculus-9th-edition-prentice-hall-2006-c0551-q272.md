---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q272"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 30
question_label: "11.1 Exercise 30"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q272.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-32, find the arc length of the given curve.

30. $x = t^2$, $y = \frac{4\sqrt3}{3}t^{3/2}$, $z = 3t$, $1 \le t \le 4$

## Hint

The speed simplifies to $2t + 3$.

## Solution

$x' = 2t$, $y' = 2\sqrt3\,t^{1/2}$, $z' = 3$, so

$$\text{speed} = \sqrt{4t^2 + 12t + 9} = 2t + 3.$$

Thus $L = \int_1^4(2t + 3)\,dt = \left[t^2 + 3t\right]_1^4 = 28 - 4 = 24$.