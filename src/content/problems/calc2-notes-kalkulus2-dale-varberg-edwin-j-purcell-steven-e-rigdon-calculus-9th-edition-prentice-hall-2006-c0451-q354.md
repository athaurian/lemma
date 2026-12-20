---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q354"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.4 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q354.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

31. $\displaystyle\sum_{n=1}^{\infty} \frac{n^{n}}{(2n)!}$

## Hint

Use the Ratio Test. Recall $(2n+2)! = (2n+2)(2n+1)(2n)!$.

## Solution

With $a_n = \frac{n^{n}}{(2n)!}$,

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^{n+1}}{(2n+2)!}\cdot\frac{(2n)!}{n^{n}} = \frac{(n+1)^{n+1}}{(2n+2)(2n+1)\,n^{n}} = \frac{(n+1)\left(1+\frac{1}{n}\right)^{n}}{(2n+2)(2n+1)} = \frac{\left(1+\frac{1}{n}\right)^{n}}{2(2n+1)}.$$

Since $\left(1+\frac{1}{n}\right)^{n} \to e$ and $2(2n+1) \to \infty$, the ratio tends to $0 < 1$. By the **Ratio Test** the series converges.
