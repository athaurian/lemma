---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 7
question_label: "9.4 Exercise 7"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q330.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 5–10, use the Ratio Test to determine convergence or divergence.*

7. $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{n^{100}}$

## Hint

The factorial grows faster than any fixed power. Apply the Ratio Test.

## Solution

With $a_n = \frac{n!}{n^{100}}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{100}}\cdot\frac{n^{100}}{n!} = (n+1)\left(\frac{n}{n+1}\right)^{100} = (n+1)\left(1+\frac{1}{n}\right)^{-100}.$$

Since $\left(1+\frac{1}{n}\right)^{-100} \to 1$ and $n+1 \to \infty$, the ratio tends to $\infty > 1$. By the Ratio Test the series diverges.
