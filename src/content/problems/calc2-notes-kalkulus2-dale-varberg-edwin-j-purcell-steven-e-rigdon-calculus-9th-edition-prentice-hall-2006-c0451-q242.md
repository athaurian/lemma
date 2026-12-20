---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q242"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "9.2 Exercise 16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q242.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 15–20, write the given decimal as an infinite series, then find the sum of the series, and finally, use the result to write the decimal as a ratio of two integers (see Example 2).*

16. $0.21212121\ldots$

## Hint

The block $21$ repeats, so factor $\frac{21}{100}$ out of a geometric series.

## Solution

The block $21$ repeats every two digits:

$$0.21212121\ldots = \frac{21}{100} + \frac{21}{100^2} + \frac{21}{100^3} + \cdots = \sum_{k=1}^{\infty} \frac{21}{100^k}.$$

This is geometric with first term $\frac{21}{100}$ and ratio $\frac{1}{100}$, so

$$\sum_{k=1}^{\infty} \frac{21}{100^k} = \frac{21/100}{1-1/100} = \frac{21/100}{99/100} = \frac{21}{99} = \frac{7}{33}.$$

Hence $0.21212121\ldots = \frac{7}{33}$.
