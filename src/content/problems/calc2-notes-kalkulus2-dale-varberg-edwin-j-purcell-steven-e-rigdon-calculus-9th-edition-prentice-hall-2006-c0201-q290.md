---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q290"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 38
question_label: "4.1 Exercise 38"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q290.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In the song *The Twelve Days of Christmas*, my true love gave me 1 gift on the first day, $1+2$ gifts on the second day, $1+2+3$ gifts on the third day, and so on for 12 days.

(a) Find the total number of gifts given in 12 days.

(b) Find a simple formula for $T_n$, the total number of gifts given during a Christmas of $n$ days.

## Hint

On day $d$ the gifts number $1+2+\cdots+d = d(d+1)/2$.

## Solution

**(a)** On day $d$ there are $1 + 2 + \cdots + d = \frac{d(d+1)}{2}$ gifts, so the 12-day total is
$$\sum_{d=1}^{12}\frac{d(d+1)}{2} = \frac12\left(\sum_{d=1}^{12}d^2 + \sum_{d=1}^{12}d\right) = \frac12(650 + 78) = \boxed{364}.$$

**(b)** In general
$$T_n = \sum_{d=1}^{n}\frac{d(d+1)}{2} = \frac12\left[\frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2}\right] = \frac{n(n+1)(n+2)}{6}.$$
Check: $T_{12} = \frac{12\cdot13\cdot14}{6} = 364$.
