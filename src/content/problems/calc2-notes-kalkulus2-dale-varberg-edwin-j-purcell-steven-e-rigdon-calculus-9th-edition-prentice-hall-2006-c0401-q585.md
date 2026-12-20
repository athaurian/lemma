---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q585"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 23
question_label: "7.7 Sample Test Problem 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q585.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int e^{t/3}\sin 3t\,dt$$

## Hint

Use the formula $\int e^{at}\sin bt\,dt = \frac{e^{at}(a\sin bt-b\cos bt)}{a^2+b^2}$.

## Solution

With $a = 1/3$ and $b = 3$, $a^2+b^2 = \frac19+9 = \frac{82}{9}$, so

$$\int e^{t/3}\sin 3t\,dt = \frac{9}{82}e^{t/3}\left(\frac13\sin 3t-3\cos 3t\right)+C = \boxed{\frac{3e^{t/3}}{82}\left(\sin 3t-9\cos 3t\right)+C}$$
