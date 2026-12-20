---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q490"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "9.7 Exercise 25"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q490.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the sum of each of the following series by recognizing how it is related to something familiar.

(a) $x - x^2 + x^3 - x^4 + x^5 - \cdots$

(b) $\frac{1}{2!} + \frac{x}{3!} + \frac{x^2}{4!} + \frac{x^3}{5!} + \cdots$

(c) $2x + \frac{4x^2}{2} + \frac{8x^3}{3} + \frac{16x^4}{4} + \cdots$

## Hint

Match each series to a geometric series or a standard series, then substitute.

## Solution

(a) This is a geometric series with first term $x$ and ratio $-x$:
$$x - x^2 + x^3 - \cdots = \frac{x}{1+x}, \qquad |x| < 1.$$

(b) Recognize the series of $e^x$, with the first two terms removed:
$$e^x - 1 - x = \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots = x^2\left(\frac{1}{2!} + \frac{x}{3!} + \frac{x^2}{4!} + \cdots\right).$$
Hence the sum is $\frac{e^x - 1 - x}{x^2}$ (with value $\frac12$ at $x = 0$).

(c) The series is $\sum_{n=1}^{\infty}\frac{(2x)^n}{n} = -\ln(1 - 2x)$ for $|2x| < 1$, that is $|x| < \frac12$.
