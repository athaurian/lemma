---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q222"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 57
question_label: "9.1 Exercise 57"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q222.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

57. $\lim_{n\to\infty}\left(\dfrac{n-1}{n+1}\right)^n$

## Hint

Split into $(1-1/n)^n/(1+1/n)^n$.

## Solution

Write

$$\left(\frac{n-1}{n+1}\right)^n = \frac{\left(1-\frac{1}{n}\right)^n}{\left(1+\frac{1}{n}\right)^n}.$$

The numerator tends to $e^{-1}$ and the denominator tends to $e$, so the limit is $e^{-1}/e = e^{-2}$.
