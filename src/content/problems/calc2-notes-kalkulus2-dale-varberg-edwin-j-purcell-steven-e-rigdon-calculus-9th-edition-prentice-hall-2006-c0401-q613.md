---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q613"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 51
question_label: "7.7 Sample Test Problem 51"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q613.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 430)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region bounded by the curve $s = t/(t-1)^2$, $s = 0$, $t = -6$, and $t = 0$.

## Hint

On $[-6,0]$ the curve lies below the $t$-axis, so integrate the negative of the function.

## Solution

On $-6 \le t \le 0$, $t \le 0$ and $(t-1)^2 > 0$, so $s \le 0$. The area is

$$A = -\int_{-6}^0\frac{t\,dt}{(t-1)^2} = -\int_{-6}^0\left(\frac{1}{t-1}+\frac{1}{(t-1)^2}\right)dt = -\left[\ln|t-1|-\frac{1}{t-1}\right]_{-6}^0.$$

Thus

$$A = -\left[\left(0+1\right)-\left(\ln 7+\frac17\right)\right] = \boxed{\ln 7-\frac67}$$
