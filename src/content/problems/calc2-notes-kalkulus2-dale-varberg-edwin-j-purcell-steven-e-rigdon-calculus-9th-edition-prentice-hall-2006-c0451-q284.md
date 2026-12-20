---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q284"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 8
question_label: "9.3 Exercise 8"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q284.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

8. $\sum_{k=1}^{\infty}\dfrac{k^2}{e^k}$

## Hint

Use $f(x) = x^2e^{-x}$ and integrate by parts twice.

## Solution

Take $f(x) = x^2e^{-x}$, continuous, positive, and decreasing for $x \ge 2$. With $\int x^2e^{-x}\,dx = -(x^2+2x+2)e^{-x}$,

$$\int_1^{\infty}x^2e^{-x}\,dx = \lim_{A\to\infty}\left[-(x^2+2x+2)e^{-x}\right]_1^A = 0 + 5e^{-1} = \frac{5}{e},$$

which is finite. The integral converges, so the series **converges**.
