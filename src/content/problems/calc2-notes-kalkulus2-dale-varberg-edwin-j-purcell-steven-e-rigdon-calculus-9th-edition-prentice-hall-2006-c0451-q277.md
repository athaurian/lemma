---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q277"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "9.3 Exercise 1"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q277.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

$\sum_{k=0}^{\infty}\dfrac{1}{k+3}$

## Hint

Use $f(x) = 1/(x+3)$ and evaluate $\int_0^{\infty} f(x)\,dx$.

## Solution

Take $f(x) = \dfrac{1}{x+3}$ for $x \ge 0$, which is continuous, positive, and decreasing, with $f(k) = 1/(k+3)$. Then

$$\int_0^{\infty}\frac{dx}{x+3} = \lim_{A\to\infty}\left[\ln(x+3)\right]_0^A = \lim_{A\to\infty}\ln\frac{A+3}{3} = \infty.$$

The integral diverges, so by the Integral Test the series **diverges**.
