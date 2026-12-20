---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q076"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 36
question_label: "9.9 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q076.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 29-36, find a good bound for the maximum value of the given expression, given that $c$ is in the stated interval. Answers may vary depending on the technique used. (See Example 5.)

$$\left|\frac{c^2-c}{\cos c}\right|; \quad \left[0,\frac{\pi}{4}\right]$$

## Hint

On $[0,\pi/4]$, $c^2-c\le 0$, so $|c^2-c|=c-c^2$. Bound the numerator and the denominator separately.

## Solution

On $[0,\pi/4]$, $c^2-c\le 0$, so

$$\left|\frac{c^2-c}{\cos c}\right|=\frac{c-c^2}{\cos c}.$$

The numerator satisfies $c-c^2=\frac14-\left(c-\frac12\right)^2\le\frac14$, and the denominator satisfies $\cos c\ge\cos\frac{\pi}{4}=\frac{\sqrt{2}}{2}$ because $\cos$ is decreasing on $[0,\pi/4]$. Hence

$$\left|\frac{c^2-c}{\cos c}\right|\le\frac{1/4}{\sqrt{2}/2}=\frac{\sqrt{2}}{4}\approx 0.35355.$$

A good bound is $\frac{\sqrt{2}}{4}$ (the actual maximum is about $0.291$).
