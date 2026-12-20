---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 1
question_label: "9.4 Exercise 1"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q324.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–4, use the Limit Comparison Test to determine convergence or divergence.*

1. $\displaystyle\sum_{n=1}^{\infty} \frac{n}{n^{2}+2n+3}$

## Hint

Compare with $b_n = \frac{1}{n}$, the dominant term of the denominator.

## Solution

For large $n$ the numerator is $n$ and the denominator behaves like $n^2$, so $a_n$ behaves like $\frac{1}{n}$. Take $b_n = \frac{1}{n}$ and compute

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{n^2}{n^{2}+2n+3} = 1,$$

which is finite and positive. Since the harmonic series $\sum \frac{1}{n}$ diverges, the Limit Comparison Test shows that the given series diverges.
