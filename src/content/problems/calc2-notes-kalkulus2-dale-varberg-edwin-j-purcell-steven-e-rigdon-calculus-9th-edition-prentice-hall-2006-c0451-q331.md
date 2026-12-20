---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q331"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 8
question_label: "9.4 Exercise 8"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q331.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 5–10, use the Ratio Test to determine convergence or divergence.*

8. $\displaystyle\sum_{n=1}^{\infty} n\left(\frac{1}{3}\right)^{n}$

## Hint

Apply the Ratio Test with $a_n = n\left(\frac{1}{3}\right)^n$.

## Solution

With $a_n = n\left(\frac{1}{3}\right)^{n}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)(1/3)^{n+1}}{n(1/3)^{n}} = \frac{1}{3}\cdot\frac{n+1}{n}.$$

Since $\frac{n+1}{n} \to 1$, the ratio tends to $\frac{1}{3} < 1$. By the Ratio Test the series converges.
