---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q239"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 13
question_label: "9.2 Exercise 13"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q239.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

13. $\displaystyle\sum_{k=2}^{\infty} \left(\frac{3}{(k-1)^{2}} - \frac{3}{k^{2}}\right)$

## Hint

Telescope the partial sums.

## Solution

With $b_k = \dfrac{3}{k^2}$ the term is $b_{k-1} - b_k$, so the $n$-th partial sum collapses:

$$S_n = \sum_{k=2}^{n} \left(\frac{3}{(k-1)^{2}} - \frac{3}{k^{2}}\right) = \frac{3}{1^2} - \frac{3}{n^{2}} = 3 - \frac{3}{n^{2}}.$$

Since $\lim_{n \to \infty} S_n = 3$, the series converges with sum $3$.
