---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q269"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 27
question_label: "11.1 Exercise 27"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q269.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-32, find the arc length of the given curve.

27. $x = t^{3/2}$, $y = 3t$, $z = 4t$, $1 \le t \le 4$

## Hint

The speed is $\sqrt{\frac94 t + 25}$.

## Solution

$x' = \frac32 t^{1/2}$, $y' = 3$, $z' = 4$, so the speed is

$$\sqrt{\frac94 t + 9 + 16} = \sqrt{\frac94 t + 25}.$$

Thus

$$L = \int_1^4\left(\frac94 t + 25\right)^{1/2}dt = \frac{4}{9}\cdot\frac23\left[\left(\frac94 t + 25\right)^{3/2}\right]_1^4 = \frac{8}{27}\left(34\sqrt{34} - \frac{109\sqrt{109}}{8}\right) = \frac{272\sqrt{34} - 109\sqrt{109}}{27} \approx 16.594.$$