---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q337"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 14
question_label: "9.4 Exercise 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q337.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

14. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n+1}}{n^{2}+1}$

## Hint

The term behaves like $\frac{\sqrt{n}}{n^{2}} = \frac{1}{n^{3/2}}$.

## Solution

For large $n$ the term behaves like $\frac{n^{1/2}}{n^{2}} = \frac{1}{n^{3/2}}$. For $n \ge 1$ we have $n+1 \le 2n$ and $n^{2}+1 > n^{2}$, hence

$\frac{\sqrt{n+1}}{n^{2}+1} \le \frac{\sqrt{2n}}{n^{2}} = \sqrt{2}\,\frac{1}{n^{3/2}}.$

Since $\sum \frac{1}{n^{3/2}}$ converges ($p$-series, $p = \frac{3}{2} > 1$), the series converges by the **Ordinary Comparison Test**.
