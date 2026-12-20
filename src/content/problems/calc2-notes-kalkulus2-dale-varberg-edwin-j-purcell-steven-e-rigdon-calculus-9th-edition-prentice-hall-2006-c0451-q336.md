---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q336"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 13
question_label: "9.4 Exercise 13"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q336.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

13. $\displaystyle\sum_{n=1}^{\infty} \frac{n+3}{n^{2}\sqrt{n}}$

## Hint

Simplify $n^2\sqrt{n}$ as a single power and compare with a $p$-series.

## Solution

Since $n^{2}\sqrt{n} = n^{5/2}$, the term is $\frac{n+3}{n^{5/2}}$, which behaves like $\frac{n}{n^{5/2}} = \frac{1}{n^{3/2}}$. Take $b_n = \frac{1}{n^{3/2}}$:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{(n+3)n^{3/2}}{n^{5/2}} = \lim_{n \to \infty} \frac{n+3}{n} = 1.$$

Since $\sum \frac{1}{n^{3/2}}$ converges ($p$-series, $p = \frac{3}{2} > 1$), the series converges by the **Limit Comparison Test**.
