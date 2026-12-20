---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 10
question_label: "9.4 Exercise 10"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 5–10, use the Ratio Test to determine convergence or divergence.*

10. $\displaystyle\sum_{k=1}^{\infty} \frac{3^{k}+k}{k!}$

## Hint

Apply the Ratio Test. The $3^k$ is dominated by $k!$.

## Solution

With $a_k = \frac{3^{k}+k}{k!}$,

$$\frac{a_{k+1}}{a_k} = \frac{3^{k+1}+k+1}{(k+1)!}\cdot\frac{k!}{3^{k}+k} = \frac{1}{k+1}\cdot\frac{3^{k+1}+k+1}{3^{k}+k}.$$

The second factor tends to $3$ (divide numerator and denominator by $3^k$) while $\frac{1}{k+1} \to 0$, so the ratio tends to $0 < 1$. By the Ratio Test the series converges.
