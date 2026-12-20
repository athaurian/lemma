---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q363"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "9.4 Exercise 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

40. Prove that if $\sum a_{n}$ is a convergent series of positive terms then $\sum \ln(1+a_{n})$ converges.

## Hint

For $a_n > 0$, $\ln(1+a_n) < a_n$.

## Solution

For $x > 0$ we have $\ln(1+x) < x$ (the logarithm lies below the tangent line at $1$, or integrate $\frac{1}{1+t} < 1$). Hence

$$0 < \ln(1+a_n) < a_n$$

for every $n$. Since $\sum a_n$ converges, the Ordinary Comparison Test gives that $\sum \ln(1+a_n)$ converges. $\blacksquare$
