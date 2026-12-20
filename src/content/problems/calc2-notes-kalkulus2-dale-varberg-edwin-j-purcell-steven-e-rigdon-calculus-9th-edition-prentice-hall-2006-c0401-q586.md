---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q586"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 24
question_label: "7.7 Sample Test Problem 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q586.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{t+9}{t^3+9t}\,dt$$

## Hint

Use partial fractions with $t^3+9t = t(t^2+9)$.

## Solution

Write

$$\frac{t+9}{t(t^2+9)} = \frac{A}{t}+\frac{Bt+C}{t^2+9},$$

which gives $t+9 = A(t^2+9)+(Bt+C)t$, so $A = 1$, $C = 1$, $B = -1$. Then

$$\int\left(\frac1t-\frac{t}{t^2+9}+\frac{1}{t^2+9}\right)dt = \boxed{\ln|t|-\frac12\ln(t^2+9)+\frac13\arctan\frac{t}{3}+C}$$
