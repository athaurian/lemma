---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q279"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.3 Exercise 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q279.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

$\sum_{k=0}^{\infty}\dfrac{k}{k^2+3}$

## Hint

Use $f(x) = x/(x^2+3)$ and integrate with the substitution $u = x^2+3$.

## Solution

Take $f(x) = \dfrac{x}{x^2+3}$, positive for $x \ge 0$ and decreasing for $x \ge \sqrt{3}$ (its derivative is $(3-x^2)/(x^2+3)^2$). Then

$$\int_0^{\infty}\frac{x\,dx}{x^2+3} = \lim_{A\to\infty}\frac{1}{2}\left[\ln(x^2+3)\right]_0^A = \lim_{A\to\infty}\frac{1}{2}\ln\frac{A^2+3}{3} = \infty.$$

The integral diverges, so the series **diverges**.
