---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q325"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 2
question_label: "9.4 Exercise 2"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q325.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–4, use the Limit Comparison Test to determine convergence or divergence.*

2. $\displaystyle\sum_{n=1}^{\infty} \frac{3n+1}{n^{3}-4}$

## Hint

Compare with $b_n = \frac{1}{n^2}$.

## Solution

For large $n$, $a_n = \frac{3n+1}{n^{3}-4}$ behaves like $\frac{3n}{n^3} = \frac{3}{n^2}$. Take $b_n = \frac{1}{n^2}$:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{(3n+1)n^2}{n^{3}-4} = \lim_{n \to \infty} \frac{3+1/n}{1-4/n^3} = 3,$$

which is finite and positive. Since $\sum \frac{1}{n^2}$ converges ($p$-series with $p = 2 > 1$), the given series converges.
