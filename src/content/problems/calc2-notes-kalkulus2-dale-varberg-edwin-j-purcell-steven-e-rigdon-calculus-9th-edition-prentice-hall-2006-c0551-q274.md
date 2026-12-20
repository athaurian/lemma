---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q274"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 32
question_label: "11.1 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q274.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-32, find the arc length of the given curve.

32. $x = 2\cos t$, $y = 2\sin t$, $z = t/20$, $0 \le t \le 8\pi$

## Hint

The speed is constant.

## Solution

The speed is $\sqrt{4\sin^2 t + 4\cos^2 t + 1/400} = \dfrac{\sqrt{1601}}{20}$, so

$$L = \int_0^{8\pi}\frac{\sqrt{1601}}{20}\,dt = \frac{2\pi\sqrt{1601}}{5} \approx 50.28.$$