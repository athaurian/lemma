---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q119"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 15
question_label: "Concepts Test 15"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

The Ratio Test will not help in determining the convergence or divergence of $\sum_{n=1}^{\infty}\frac{2n+3}{3n^4+2n^3+3n+1}$.

## Hint

Compute $\lim a_{n+1}/a_n$ for the terms of the series.

## Solution

True. Let $a_n = \frac{2n+3}{3n^4+2n^3+3n+1}$. Both the numerator and the denominator are polynomials, with degrees $1$ and $4$. Then
$$\frac{a_{n+1}}{a_n} = \frac{2n+5}{2n+3}\cdot\frac{3n^4+2n^3+3n+1}{3(n+1)^4+2(n+1)^3+3(n+1)+1} \to 1 \cdot 1 = 1.$$
The ratio test is inconclusive when the limit equals $1$, so it cannot decide this series. (The series does converge, by comparison with $\sum 1/n^3$, but the ratio test does not show it.)
