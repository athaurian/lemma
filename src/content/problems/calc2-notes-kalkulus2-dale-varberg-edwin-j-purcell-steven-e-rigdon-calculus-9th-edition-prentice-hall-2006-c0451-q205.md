---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q205"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "9.1 Exercise 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Use the technique of Problem 39 to find $\lim_{n\to\infty} a_n$ of Problem 36.

## Hint

Take limits in $a_{n+1} = \frac{1}{2}(a_n + 2/a_n)$.

## Solution

The sequence of Problem 36 converges (AM-GM bound and decreasing), say to $L \ge \sqrt{2} > 0$. Taking limits in

$$a_{n+1} = \frac{1}{2}\left(a_n + \frac{2}{a_n}\right)$$

gives $L = \frac{1}{2}\left(L + \frac{2}{L}\right)$, so $2L^2 = L^2 + 2$ and $L^2 = 2$. Since $L > 0$, $L = \sqrt{2}$.
