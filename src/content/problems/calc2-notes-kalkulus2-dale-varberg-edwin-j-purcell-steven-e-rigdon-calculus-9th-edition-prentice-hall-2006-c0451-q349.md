---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q349"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 26
question_label: "9.4 Exercise 26"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q349.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

26. $\displaystyle\frac{\ln 2}{2^{2}} + \frac{\ln 3}{3^{2}} + \frac{\ln 4}{4^{2}} + \frac{\ln 5}{5^{2}} + \cdots$

## Hint

The general term is $\frac{\ln n}{n^{2}}$. Compare with a convergent $p$-series, using that $\ln n$ grows slower than any power of $n$.

## Solution

The general term is $a_n = \frac{\ln n}{n^{2}}$. Since $\lim_{n \to \infty} \frac{\ln n}{\sqrt{n}} = 0$, for large $n$ we have $\ln n \le \sqrt{n}$, hence

$$\frac{\ln n}{n^{2}} \le \frac{\sqrt{n}}{n^{2}} = \frac{1}{n^{3/2}}.$$

Since $\sum \frac{1}{n^{3/2}}$ converges, the series converges by the **Ordinary Comparison Test**.
