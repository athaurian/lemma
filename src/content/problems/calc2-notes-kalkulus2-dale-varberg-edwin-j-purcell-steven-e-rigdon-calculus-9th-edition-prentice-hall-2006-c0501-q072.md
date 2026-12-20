---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q072"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 32
question_label: "9.9 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q072.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$\left|\frac{4c}{c+4}\right|; \quad [0,1]$$

## Hint

The expression is nonnegative and increasing on $[0,1]$.

## Solution

For $c\in[0,1]$, $\frac{4c}{c+4}\ge 0$, and

$$\left(\frac{4c}{c+4}\right)'=\frac{4(c+4)-4c}{(c+4)^2}=\frac{16}{(c+4)^2}>0,$$

so the maximum is at $c=1$:

$$\frac{4}{5}=0.8.$$

A good bound is $\frac{4}{5}$ (any number at least $0.8$ works).
