---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q576"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "7.7 Sample Test Problem 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q576.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \frac{w^3}{1-w^2}\,dw$$

## Hint

Substitute $u = 1-w^2$.

## Solution

Let $u = 1-w^2$, so $du = -2w\,dw$ and $w^2 = 1-u$. Then

$$\int\frac{w^3}{1-w^2}\,dw = -\frac12\int\frac{1-u}{u}\,du = -\frac12\int\left(\frac1u-1\right)du = -\frac12\ln|u|+\frac{u}{2}+C.$$

Therefore

$$\boxed{-\frac12\ln\left|1-w^2\right|-\frac{w^2}{2}+C}$$
