---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q578"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 16
question_label: "7.7 Sample Test Problem 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q578.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{3\,dt}{t^3-1}$$

## Hint

Factor $t^3-1$ and use partial fractions.

## Solution

Since $t^3-1 = (t-1)(t^2+t+1)$,

$$\frac{3}{t^3-1} = \frac{1}{t-1}-\frac{t+2}{t^2+t+1}.$$

For the second term, $t+2 = \frac12(2t+1)+\frac32$, so

$$\int\frac{t+2}{t^2+t+1}\,dt = \frac12\ln(t^2+t+1)+\frac{3}{2}\cdot\frac{2}{\sqrt3}\arctan\frac{2t+1}{\sqrt3}.$$

Therefore

$$\boxed{\ln|t-1|-\frac12\ln(t^2+t+1)-\sqrt3\arctan\frac{2t+1}{\sqrt3}+C}$$
