---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q328"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 5
question_label: "9.4 Exercise 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q328.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 5–10, use the Ratio Test to determine convergence or divergence.*

5. $\displaystyle\sum_{n=1}^{\infty} \frac{8^{n}}{n!}$

## Hint

Apply the Ratio Test: the factorial in the denominator dominates.

## Solution

With $a_n = \frac{8^n}{n!}$,

$$\frac{a_{n+1}}{a_n} = \frac{8^{n+1}}{(n+1)!}\cdot\frac{n!}{8^{n}} = \frac{8}{n+1}.$$

Since $\lim_{n \to \infty} \frac{8}{n+1} = 0 < 1$, the Ratio Test shows that the series converges.
