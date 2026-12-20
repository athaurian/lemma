---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q355"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.4 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q355.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

32. $\displaystyle\sum_{n=2}^{\infty} \left(1-\frac{1}{n}\right)^{n}$

## Hint

Find the limit of the terms. Recall $\left(1+\frac{1}{n}\right)^{n} \to e$.

## Solution

The $n$-th term is $\left(1-\frac{1}{n}\right)^{n} = \left(\frac{n-1}{n}\right)^{n} = \frac{1}{\left(1+\frac{1}{n-1}\right)^{n-1}}\cdot\frac{n-1}{n}$, and

$$\lim_{n \to \infty}\left(1-\frac{1}{n}\right)^{n} = \frac{1}{e} \neq 0.$$

By the **$n$th-Term Test** the series diverges.
