---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q238"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 12
question_label: "9.2 Exercise 12"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q238.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

12. $\displaystyle\sum_{k=1}^{\infty} \frac{4^{k+1}}{7^{k-1}}$

## Hint

Rewrite the terms in the form $a r^{k-1}$.

## Solution

Rewrite:

$$\frac{4^{k+1}}{7^{k-1}} = \frac{4^2 \cdot 4^{k-1}}{7^{k-1}} = 16\left(\frac{4}{7}\right)^{k-1}.$$

This is geometric with ratio $r = \frac{4}{7}$, and $|r| < 1$, so it converges:

$$\sum_{k=1}^{\infty} 16\left(\frac{4}{7}\right)^{k-1} = \frac{16}{1-\frac{4}{7}} = \frac{16}{3/7} = \frac{112}{3}.$$

The series converges with sum $\frac{112}{3}$.
