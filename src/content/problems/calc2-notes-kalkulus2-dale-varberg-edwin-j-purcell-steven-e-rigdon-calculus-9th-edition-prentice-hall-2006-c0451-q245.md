---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q245"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 19
question_label: "9.2 Exercise 19"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q245.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 15–20, write the given decimal as an infinite series, then find the sum of the series, and finally, use the result to write the decimal as a ratio of two integers (see Example 2).*

19. $0.49999\ldots$

## Hint

Split off the leading $\frac{4}{10}$ and treat the repeating $9$s as a geometric series.

## Solution

Write

$$0.49999\ldots = \frac{4}{10} + \frac{9}{100} + \frac{9}{1000} + \cdots = \frac{4}{10} + \sum_{k=2}^{\infty} \frac{9}{10^k}.$$

The series is geometric with first term $\frac{9}{100}$ and ratio $\frac{1}{10}$, so

$$\sum_{k=2}^{\infty} \frac{9}{10^k} = \frac{9/100}{1-1/10} = \frac{9/100}{9/10} = \frac{1}{10}.$$

Therefore

$$0.49999\ldots = \frac{4}{10} + \frac{1}{10} = \frac{5}{10} = \frac{1}{2}.$$

Hence $0.49999\ldots = \frac{1}{2}$.
