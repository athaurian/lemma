---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q241"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 15
question_label: "9.2 Exercise 15"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q241.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 15–20, write the given decimal as an infinite series, then find the sum of the series, and finally, use the result to write the decimal as a ratio of two integers (see Example 2).*

15. $0.22222\ldots$

## Hint

The digit $2$ repeats, so $0.22222\ldots = \frac{2}{10} + \frac{2}{10^2} + \frac{2}{10^3} + \cdots$.

## Solution

Write the repeating decimal as an infinite series:

$$0.22222\ldots = \frac{2}{10} + \frac{2}{10^2} + \frac{2}{10^3} + \cdots = \sum_{k=1}^{\infty} \frac{2}{10^k}.$$

This is geometric with first term $\frac{2}{10}$ and ratio $\frac{1}{10}$, so

$$\sum_{k=1}^{\infty} \frac{2}{10^k} = \frac{2/10}{1-1/10} = \frac{2/10}{9/10} = \frac{2}{9}.$$

Hence $0.22222\ldots = \frac{2}{9}$.
