---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q356"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.4 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q356.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

33. $\displaystyle\sum_{n=1}^{\infty} \frac{4^{n}+n}{n!}$

## Hint

Use the Ratio Test, or compare with $\sum \frac{4^{n}}{n!} + \sum \frac{n}{n!}$.

## Solution

With $a_n = \frac{4^{n}+n}{n!}$,

$$\frac{a_{n+1}}{a_n} = \frac{4^{n+1}+n+1}{4^{n}+n}\cdot\frac{1}{n+1}.$$

The first factor tends to $4$ (divide by $4^n$) and $\frac{1}{n+1} \to 0$, so the ratio tends to $0 < 1$. By the **Ratio Test** the series converges.
