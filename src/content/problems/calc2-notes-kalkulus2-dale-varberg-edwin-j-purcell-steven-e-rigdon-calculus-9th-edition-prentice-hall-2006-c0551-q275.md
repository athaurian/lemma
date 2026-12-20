---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q275"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 33
question_label: "11.1 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 33-36, set up a definite integral for the arc length of the given curve. Use the Parabolic Rule with $n = 10$ or a CAS to approximate the integral.

33. $x = \sqrt{t}$, $y = t$, $z = t$, $1 \le t \le 6$

## Hint

Compute $x'^2 + y'^2 + z'^2$ and integrate its square root.

## Solution

$x' = \dfrac{1}{2\sqrt t}$, $y' = 1$, $z' = 1$, so

$$L = \int_1^6\sqrt{\frac{1}{4t} + 2}\,dt \approx 7.227$$
