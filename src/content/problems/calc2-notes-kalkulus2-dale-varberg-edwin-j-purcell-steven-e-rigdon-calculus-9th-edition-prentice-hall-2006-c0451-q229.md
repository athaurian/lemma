---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q229"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.2 Exercise 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q229.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

3. $\displaystyle\sum_{k=0}^{\infty} \left[2\left(\frac{1}{4}\right)^{k} + 3\left(-\frac{1}{3}\right)^{k}\right]$

## Hint

Split into two geometric series and sum each separately.

## Solution

Both parts are geometric, with ratios $\frac{1}{4}$ and $-\frac{1}{3}$, both of absolute value less than $1$. Therefore

$$\sum_{k=0}^{\infty} 2\left(\frac{1}{4}\right)^{k} = \frac{2}{1-\frac{1}{4}} = \frac{2}{3/4} = \frac{8}{3},$$

$$\sum_{k=0}^{\infty} 3\left(-\frac{1}{3}\right)^{k} = \frac{3}{1+\frac{1}{3}} = \frac{3}{4/3} = \frac{9}{4}.$$

Adding,

$$\sum_{k=0}^{\infty} \left[2\left(\frac{1}{4}\right)^{k} + 3\left(-\frac{1}{3}\right)^{k}\right] = \frac{8}{3} + \frac{9}{4} = \frac{32+27}{12} = \frac{59}{12}.$$

The series converges with sum $\frac{59}{12}$.
