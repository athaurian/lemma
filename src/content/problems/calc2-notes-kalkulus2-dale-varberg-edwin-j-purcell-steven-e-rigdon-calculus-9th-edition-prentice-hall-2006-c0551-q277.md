---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q277"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps111"
question_number: 35
question_label: "11.1 Exercise 35"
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

35. $x = 2\cos t$, $y = \sin t$, $z = t$, $0 \le t \le 6\pi$

## Hint

Compute $x'^2 + y'^2 + z'^2$ and integrate its square root.

## Solution

$x' = -2\sin t$, $y' = \cos t$, $z' = 1$, so

$$L = \int_0^{6\pi}\sqrt{4\sin^2 t + \cos^2 t + 1}\,dt = \int_0^{6\pi}\sqrt{2 + 3\sin^2 t}\,dt \approx 34.840.$$
