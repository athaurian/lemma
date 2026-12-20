---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q287"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 11
question_label: "9.3 Exercise 11"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q287.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

11. $\sum_{k=1}^{\infty}ke^{-3k^2}$

## Hint

Use $f(x) = xe^{-3x^2}$ and substitute $u = -3x^2$.

## Solution

Take $f(x) = xe^{-3x^2}$, continuous, positive, and decreasing for $x \ge 1$. Then

$$\int_1^{\infty}xe^{-3x^2}\,dx = \lim_{A\to\infty}\left[-\frac{1}{6}e^{-3x^2}\right]_1^A = 0 + \frac{1}{6e^3},$$

which is finite. The integral converges, so the series **converges**.
