---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q584"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 22
question_label: "7.7 Sample Test Problem 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q584.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \ln(y^2+9)\,dy$$

## Hint

Integrate by parts with $u = \ln(y^2+9)$.

## Solution

With $u = \ln(y^2+9)$ and $dv = dy$,

$$\int\ln(y^2+9)\,dy = y\ln(y^2+9)-\int\frac{2y^2}{y^2+9}\,dy = y\ln(y^2+9)-2\int\left(1-\frac{9}{y^2+9}\right)dy.$$

Therefore

$$\boxed{y\ln(y^2+9)-2y+6\arctan\frac{y}{3}+C}$$
