---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q344"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 21
question_label: "9.4 Exercise 21"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q344.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

21. $\displaystyle\frac{2}{1\cdot 3\cdot 4} + \frac{3}{2\cdot 4\cdot 5} + \frac{4}{3\cdot 5\cdot 6} + \frac{5}{4\cdot 6\cdot 7} + \cdots$

## Hint

The general term is $\frac{n+1}{n(n+2)(n+3)}$, which behaves like $\frac{1}{n^{2}}$.

## Solution

The $n$-th term is $a_n = \frac{n+1}{n(n+2)(n+3)}$. Since the numerator is linear and the denominator cubic, $a_n$ behaves like $\frac{n}{n^{3}} = \frac{1}{n^{2}}$. Take $b_n = \frac{1}{n^{2}}$:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{(n+1)n^{2}}{n(n+2)(n+3)} = \lim_{n \to \infty} \frac{n^{2}(n+1)}{n(n+2)(n+3)} = 1.$$

Since $\sum \frac{1}{n^{2}}$ converges, the series converges by the **Limit Comparison Test**.
