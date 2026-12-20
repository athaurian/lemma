---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q246"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 20
question_label: "9.2 Exercise 20"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q246.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 15–20, write the given decimal as an infinite series, then find the sum of the series, and finally, use the result to write the decimal as a ratio of two integers (see Example 2).*

20. $0.36717171\ldots$

## Hint

Only $7171\ldots$ repeats. Split the decimal into $\frac{36}{100}$ plus a geometric tail.

## Solution

The repeating block is $71$, and it starts at the third decimal place:

$$0.36717171\ldots = \frac{36}{100} + \frac{71}{10^4} + \frac{71}{10^6} + \cdots = \frac{36}{100} + \sum_{j=1}^{\infty} \frac{71}{10^{2j+2}}.$$

The series is geometric with first term $\frac{71}{10^4}$ and ratio $\frac{1}{100}$, so

$$\sum_{j=1}^{\infty} \frac{71}{10^{2j+2}} = \frac{71/10^4}{1-1/100} = \frac{71}{9900}.$$

Hence

$$0.36717171\ldots = \frac{36}{100} + \frac{71}{9900} = \frac{3564+71}{9900} = \frac{3635}{9900} = \frac{727}{1980}.$$
