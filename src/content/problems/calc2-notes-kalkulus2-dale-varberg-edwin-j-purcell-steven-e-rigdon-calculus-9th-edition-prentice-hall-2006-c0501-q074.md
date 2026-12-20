---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q074"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 34
question_label: "9.9 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q074.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$\left|\frac{\cos c}{c+2}\right|; \quad \left[0,\frac{\pi}{4}\right]$$

## Hint

Both factors $\cos c$ and $\frac{1}{c+2}$ are positive and decreasing on the interval, so their product is decreasing.

## Solution

On $[0,\pi/4]$, $\cos c>0$ and $c+2>0$, so the absolute value can be dropped. Let $h(c)=\frac{\cos c}{c+2}$. Since

$$h'(c)=\frac{-(c+2)\sin c-\cos c}{(c+2)^2}<0,$$

$h$ is decreasing and its maximum is at $c=0$:

$$h(0)=\frac{1}{2}.$$

A good bound is $\frac{1}{2}$.
