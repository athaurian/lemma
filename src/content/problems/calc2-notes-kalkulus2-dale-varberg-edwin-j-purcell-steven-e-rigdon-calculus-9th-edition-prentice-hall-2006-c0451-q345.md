---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q345"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 22
question_label: "9.4 Exercise 22"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q345.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

22. $\displaystyle\frac{1}{1^{2}+1} + \frac{2}{2^{2}+1} + \frac{3}{3^{2}+1} + \frac{4}{4^{2}+1} + \cdots$

## Hint

The general term is $\frac{n}{n^{2}+1}$, which behaves like $\frac{1}{n}$.

## Solution

The general term is $a_n = \frac{n}{n^{2}+1}$. Compare with $b_n = \frac{1}{n}$:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{n^{2}}{n^{2}+1} = 1.$$

Since the harmonic series $\sum \frac{1}{n}$ diverges, the series diverges by the **Limit Comparison Test**.
