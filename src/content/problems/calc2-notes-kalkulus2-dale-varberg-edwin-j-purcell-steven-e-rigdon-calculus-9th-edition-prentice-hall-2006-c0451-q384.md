---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q384"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 11
question_label: "9.5 Exercise 11"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q384.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 487)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 7-12, show that each series converges absolutely.

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{1}{n(n+1)}$$

## Hint

Compare the series of absolute values with a known convergent series, or apply the Ratio Test to it.

## Solution

Take absolute values:
$$\sum_{n=1}^{\infty} \frac{1}{n(n+1)}.$$
Since $\frac{1}{n(n+1)} < \frac{1}{n^2}$ and $\sum \frac{1}{n^2}$ converges, the comparison test shows the absolute series converges. Hence the series converges absolutely. (Its value is the telescoping sum $\sum_{n=1}^{\infty}\left(\frac{1}{n}-\frac{1}{n+1}\right) = 1$.)
