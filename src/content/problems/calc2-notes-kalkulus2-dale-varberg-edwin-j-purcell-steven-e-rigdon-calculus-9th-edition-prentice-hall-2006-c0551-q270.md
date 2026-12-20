---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q270"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 28
question_label: "11.1 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q270.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-32, find the arc length of the given curve.

28. $x = t^{3/2}$, $y = t^{3/2}$, $z = t$, $2 \le t \le 4$

## Hint

The speed is $\sqrt{\frac92 t + 1}$.

## Solution

$x' = y' = \frac32 t^{1/2}$, $z' = 1$, so the speed is

$$\sqrt{\frac94 t + \frac94 t + 1} = \sqrt{\frac92 t + 1}.$$

Thus

$$L = \int_2^4\left(\frac92 t + 1\right)^{1/2}dt = \frac{2}{9}\cdot\frac23\left[\left(\frac92 t + 1\right)^{3/2}\right]_2^4 = \frac{4}{27}\left(19\sqrt{19} - 10\sqrt{10}\right) \approx 7.585.$$