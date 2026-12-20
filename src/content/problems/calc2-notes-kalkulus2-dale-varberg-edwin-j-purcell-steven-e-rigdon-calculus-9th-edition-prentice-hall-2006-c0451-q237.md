---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q237"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 11
question_label: "9.2 Exercise 11"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q237.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

11. $\displaystyle\sum_{k=1}^{\infty} \left(\frac{e}{\pi}\right)^{k+1}$

## Hint

A geometric series with ratio $e/\pi$. Since $e < \pi$, the ratio is less than $1$.

## Solution

The series is geometric with ratio $r = \dfrac{e}{\pi}$. Since $e \approx 2.718 < \pi \approx 3.142$, we have $0 < r < 1$, so it converges. The first term ($k=1$) is $\left(\frac{e}{\pi}\right)^{2}$. Hence

$$\sum_{k=1}^{\infty} \left(\frac{e}{\pi}\right)^{k+1} = \frac{(e/\pi)^2}{1-e/\pi} = \frac{e^2}{\pi^2} \cdot \frac{\pi}{\pi-e} = \frac{e^2}{\pi(\pi-e)}.$$

The series converges with sum $\dfrac{e^2}{\pi(\pi-e)}$.
