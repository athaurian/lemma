---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q282"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.3 - Positive Series: The Integral Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "9.3 Exercise 6"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q282.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 476)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Integral Test to determine the convergence or divergence of each of the following series.

$\sum_{k=100}^{\infty}\dfrac{3}{(k+2)^2}$

## Hint

Use $f(x) = 3/(x+2)^2$ from $x = 100$.

## Solution

Take $f(x) = \dfrac{3}{(x+2)^2}$, continuous, positive, and decreasing on $[100, \infty)$. Then

$$\int_{100}^{\infty}\frac{3\,dx}{(x+2)^2} = \lim_{A\to\infty}\left[-\frac{3}{x+2}\right]_{100}^A = \frac{3}{102} = \frac{1}{34},$$

which is finite. The integral converges, so the series **converges**.
