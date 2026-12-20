---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "9.4 Exercise 6"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 5–10, use the Ratio Test to determine convergence or divergence.*

6. $\displaystyle\sum_{n=1}^{\infty} \frac{5^{n}}{n^{2}}$

## Hint

Apply the Ratio Test with $a_n = \frac{5^n}{n^2}$.

## Solution

With $a_n = \frac{5^n}{n^2}$,

$$\frac{a_{n+1}}{a_n} = \frac{5^{n+1}}{(n+1)^2}\cdot\frac{n^2}{5^{n}} = 5\left(\frac{n}{n+1}\right)^{2}.$$

Since $\left(\frac{n}{n+1}\right)^{2} \to 1$, the ratio tends to $5 > 1$. By the Ratio Test the series diverges.
