---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q357"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.4 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q357.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

34. $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2+n5^{n}}$

## Hint

The dominant term in the denominator is $n5^{n}$, so compare with $\sum \frac{1}{5^{n}}$.

## Solution

Take $b_n = \frac{1}{5^{n}}$:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{n}{2+n5^{n}}\cdot 5^{n} = \lim_{n \to \infty} \frac{n}{2/5^{n}+n} = 1,$$

which is finite and positive. Since the geometric series $\sum \frac{1}{5^{n}}$ converges, the series converges by the **Limit Comparison Test**.
