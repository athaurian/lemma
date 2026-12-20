---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q346"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 23
question_label: "9.4 Exercise 23"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q346.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

23. $\displaystyle\frac{1}{3} + \frac{2}{3^{2}} + \frac{3}{3^{3}} + \frac{4}{3^{4}} + \cdots$

## Hint

The general term is $\frac{n}{3^{n}}$. Try the Ratio Test.

## Solution

The general term is $a_n = \frac{n}{3^{n}}$, so

$$\frac{a_{n+1}}{a_n} = \frac{n+1}{3^{n+1}}\cdot\frac{3^{n}}{n} = \frac{1}{3}\cdot\frac{n+1}{n} \longrightarrow \frac{1}{3} < 1.$$

By the **Ratio Test** the series converges.
