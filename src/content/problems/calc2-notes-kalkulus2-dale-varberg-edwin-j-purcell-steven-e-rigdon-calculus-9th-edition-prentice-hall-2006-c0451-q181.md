---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q181"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "9.1 Exercise 16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q181.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

16. $a_n = \dfrac{n^{100}}{e^n}$

## Hint

An exponential beats every power: apply l'Hopital's Rule 100 times, or use that $e^n/n^{100}\to\infty$.

## Solution

The first five terms are

$$\frac{1}{e},\ \frac{2^{100}}{e^2},\ \frac{3^{100}}{e^3},\ \frac{4^{100}}{e^4},\ \frac{5^{100}}{e^5}.$$

For the continuous version $x^{100}/e^x$, repeated l'Hopital's Rule (100 times) leaves a constant over $e^x$, which tends to $0$. Hence $a_n \to 0$ and the sequence **converges** to $0$.
