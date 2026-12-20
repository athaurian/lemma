---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q281"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 5
question_label: "9.3 Exercise 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q281.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

$\sum_{k=1}^{\infty}\dfrac{-2}{\sqrt{k+2}}$

## Hint

The terms are all negative, so study $\sum 1/\sqrt{k+2}$ and evaluate its integral.

## Solution

The series is $-2\sum_{k=1}^{\infty}\dfrac{1}{\sqrt{k+2}}$, so it converges or diverges together with $\sum 1/\sqrt{k+2}$. Take $f(x) = \dfrac{1}{\sqrt{x+2}}$, continuous, positive, and decreasing on $[1,\infty)$:

$$\int_1^{\infty}\frac{dx}{\sqrt{x+2}} = \lim_{A\to\infty}\left[2\sqrt{x+2}\right]_1^A = \infty.$$

The integral diverges, so the series **diverges**.
