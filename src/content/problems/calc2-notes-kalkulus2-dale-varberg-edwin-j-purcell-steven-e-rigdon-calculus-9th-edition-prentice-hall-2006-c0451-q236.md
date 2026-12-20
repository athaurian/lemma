---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q236"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 10
question_label: "9.2 Exercise 10"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q236.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

10. $\displaystyle\sum_{k=1}^{\infty} \frac{2}{(k+2)k}$

## Hint

Use partial fractions and telescope.

## Solution

Decompose into partial fractions:

$$\frac{2}{k(k+2)} = \frac{1}{k} - \frac{1}{k+2}.$$

The $n$-th partial sum telescopes:

$$S_n = \sum_{k=1}^{n} \left(\frac{1}{k} - \frac{1}{k+2}\right) = 1 + \frac{1}{2} - \frac{1}{n+1} - \frac{1}{n+2}.$$

Hence $\lim_{n \to \infty} S_n = \frac{3}{2}$ and the series converges with sum $\frac{3}{2}$.
