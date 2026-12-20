---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q365"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 42
question_label: "9.4 Exercise 42"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q365.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

42. Test for convergence or divergence using the Root Test.

(a) $\displaystyle\sum_{n=2}^{\infty} \left(\frac{1}{\ln n}\right)^{n}$  (b) $\displaystyle\sum_{n=1}^{\infty} \left(\frac{n}{3n+2}\right)^{n}$  (c) $\displaystyle\sum_{n=1}^{\infty} \left(\frac{1}{2}+\frac{1}{n}\right)^{n}$

## Hint

Apply the Root Test: take the $n$th root of each term and compute its limit.

## Solution

**(a)** $a_n^{1/n} = \frac{1}{\ln n} \to 0 < 1$, so the series converges.

**(b)** $a_n^{1/n} = \frac{n}{3n+2} = \frac{1}{3+2/n} \to \frac{1}{3} < 1$, so the series converges.

**(c)** $a_n^{1/n} = \frac{1}{2}+\frac{1}{n} \to \frac{1}{2} < 1$, so the series converges.

All three series converge by the Root Test.
