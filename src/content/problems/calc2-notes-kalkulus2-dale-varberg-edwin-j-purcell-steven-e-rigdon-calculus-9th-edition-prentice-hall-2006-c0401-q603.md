---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q603"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 41
question_label: "7.7 Sample Test Problem 41"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q603.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{4x^2+3x+6}{x^2(x^2+3)}\,dx$$

## Hint

Use partial fractions.

## Solution

Write

$$\frac{4x^2+3x+6}{x^2(x^2+3)} = \frac{A}{x}+\frac{B}{x^2}+\frac{Cx+D}{x^2+3}.$$

Expanding gives $4x^2+3x+6 = A(x^3+3x)+B(x^2+3)+(Cx+D)x^2$, so $A = 1$, $B = 2$, $C = -1$, $D = 2$. Then

$$\int\left(\frac1x+\frac{2}{x^2}-\frac{x}{x^2+3}+\frac{2}{x^2+3}\right)dx = \boxed{\ln|x|-\frac2x-\frac12\ln(x^2+3)+\frac{2}{\sqrt3}\arctan\frac{x}{\sqrt3}+C}$$
