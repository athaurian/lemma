---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 19
question_label: "9.1 Exercise 19"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

19. $a_n = \left(1 + \dfrac{2}{n}\right)^{n/2}$

## Hint

Take logarithms and use $\ln(1+h)/h \to 1$ with $h = 2/n$.

## Solution

The first five terms are

$$\sqrt{3},\ 2,\ \left(\frac{5}{3}\right)^{3/2},\ \frac{9}{4},\ \left(\frac{7}{5}\right)^{5/2}.$$

Take logarithms with $h = 2/n \to 0$:

$$\ln a_n = \frac{n}{2}\ln\left(1+\frac{2}{n}\right) = \frac{\ln(1+h)}{h} \to 1.$$

Therefore $a_n \to e$ and the sequence **converges** to $e$.
