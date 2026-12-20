---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q352"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 29
question_label: "9.4 Exercise 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q352.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

29. $\displaystyle\sum_{n=1}^{\infty} \frac{4+\cos n}{n^{3}}$

## Hint

Bound the numerator and compare with $\sum \frac{5}{n^{3}}$.

## Solution

Since $-1 \le \cos n \le 1$, we have $0 < 4+\cos n \le 5$, hence

$$\frac{4+\cos n}{n^{3}} \le \frac{5}{n^{3}}.$$

The series $\sum \frac{5}{n^{3}}$ converges ($p$-series, $p = 3 > 1$), so the given series converges by the **Ordinary Comparison Test**.
