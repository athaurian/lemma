---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 4
question_label: "9.2 Exercise 4"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–14, indicate whether the given series converges or diverges. If it converges, find its sum. Hint: It may help you to write out the first few terms of the series.*

4. $\displaystyle\sum_{k=1}^{\infty} \left[5\left(\frac{1}{3}\right)^{k} - 3\left(\frac{1}{7}\right)^{k+1}\right]$

## Hint

Split into two geometric series, watching the first index of each.

## Solution

The two parts are geometric. For the first,

$$\sum_{k=1}^{\infty} 5\left(\frac{1}{3}\right)^{k} = \frac{5 \cdot \frac{1}{3}}{1-\frac{1}{3}} = \frac{5/3}{2/3} = \frac{5}{2}.$$

For the second, the first term ($k=1$) is $3\left(\frac{1}{7}\right)^{2} = \frac{3}{49}$ and the ratio is $\frac{1}{7}$, so

$$\sum_{k=1}^{\infty} 3\left(\frac{1}{7}\right)^{k+1} = \frac{3/49}{1-\frac{1}{7}} = \frac{3/49}{6/7} = \frac{3}{42} = \frac{1}{14}.$$

Therefore

$$\sum_{k=1}^{\infty} \left[5\left(\frac{1}{3}\right)^{k} - 3\left(\frac{1}{7}\right)^{k+1}\right] = \frac{5}{2} - \frac{1}{14} = \frac{35-1}{14} = \frac{17}{7}.$$

The series converges with sum $\frac{17}{7}$.
