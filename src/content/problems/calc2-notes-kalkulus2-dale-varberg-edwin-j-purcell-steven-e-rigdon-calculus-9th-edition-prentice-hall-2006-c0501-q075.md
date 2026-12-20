---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q075"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 35
question_label: "9.9 Exercise 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q075.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$\left|\frac{c^2+\sin c}{10\ln c}\right|; \quad [2,4]$$

## Hint

On $[2,4]$ the expression is positive. Differentiate $h(c)=\frac{c^2+\sin c}{10\ln c}$ and show the numerator of $h'$ is positive.

## Solution

For $c\in[2,4]$, $c^2+\sin c>0$ and $\ln c>0$, so the absolute value is the expression itself. Let $h(c)=\frac{c^2+\sin c}{10\ln c}$. Then

$$h'(c)=\frac{(2c+\cos c)\ln c-\frac{c^2+\sin c}{c}}{10(\ln c)^2}.$$

The numerator $N(c)=(2c+\cos c)\ln c-\frac{c^2+\sin c}{c}$ is positive on $[2,4]$ (for instance $N(2)\approx 0.029$ and $N(4)\approx 6.37$, and $N$ increases), so $h$ is increasing there. Hence the maximum is at $c=4$:

$$h(4)=\frac{16+\sin 4}{10\ln 4}\approx\frac{16-0.75680}{13.86294}=1.09957.$$

A good bound is $1.1$ (a cruder one is $\frac{17}{10\ln 2}\approx 2.45$).
