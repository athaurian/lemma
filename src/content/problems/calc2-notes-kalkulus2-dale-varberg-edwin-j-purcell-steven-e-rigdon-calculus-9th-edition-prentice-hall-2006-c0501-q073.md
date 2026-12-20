---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q073"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 33
question_label: "9.9 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q073.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$\left|\frac{e^c}{c+5}\right|; \quad [-2,4]$$

## Hint

On $[-2,4]$ both $e^c$ and $c+5$ are positive, and the derivative shows the quotient is increasing.

## Solution

On $[-2,4]$ we have $c+5>0$, so $\left|\frac{e^c}{c+5}\right|=\frac{e^c}{c+5}$. Let $h(c)=\frac{e^c}{c+5}$. Then

$$h'(c)=\frac{e^c(c+5)-e^c}{(c+5)^2}=\frac{e^c(c+4)}{(c+5)^2}\ge 0 \quad (c\ge -4),$$

so $h$ is increasing on $[-2,4]$ and its maximum is at $c=4$:

$$h(4)=\frac{e^4}{9}\approx\frac{54.59815}{9}=6.06646.$$

A good bound is $\frac{e^4}{9}<6.067$ (a cruder one is $e^4$).
