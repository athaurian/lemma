---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 9
question_label: "9.4 Exercise 9"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 5–10, use the Ratio Test to determine convergence or divergence.*

9. $\displaystyle\sum_{n=1}^{\infty} \frac{n^{3}}{(2n)!}$

## Hint

Apply the Ratio Test. $(2n+2)! = (2n+2)(2n+1)(2n)!$.

## Solution

With $a_n = \frac{n^{3}}{(2n)!}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{3}}{(2n+2)!}\cdot\frac{(2n)!}{n^{3}} = \left(\frac{n+1}{n}\right)^{3}\frac{1}{(2n+2)(2n+1)}.$$

The first factor tends to $1$ and the second to $0$, so the ratio tends to $0 < 1$. By the Ratio Test the series converges.
