---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q283"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 7
question_label: "9.3 Exercise 7"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q283.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

7. $\sum_{k=2}^{\infty}\dfrac{7}{4k+2}$

## Hint

Use $f(x) = 7/(4x+2)$ on $[2, \infty)$.

## Solution

Take $f(x) = \dfrac{7}{4x+2}$, continuous, positive, and decreasing on $[2, \infty)$. Then

$$\int_2^{\infty}\frac{7\,dx}{4x+2} = \lim_{A\to\infty}\frac{7}{4}\left[\ln(4x+2)\right]_2^A = \infty.$$

The integral diverges, so the series **diverges**.
