---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q187"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 22
question_label: "9.1 Exercise 22"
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

In Problems 21-30, find an explicit formula $a_n = $ ____ for each sequence, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

22. $\dfrac{1}{2^2},\ \dfrac{2}{2^3},\ \dfrac{3}{2^4},\ \dfrac{4}{2^5},\ \ldots$

## Hint

The numerator is $n$ and the exponent of $2$ is $n+1$.

## Solution

The pattern gives

$$a_n = \frac{n}{2^{n+1}}.$$

By l'Hopital's Rule on $x/2^{x+1}$, or by the ratio test, $n/2^{n+1} \to 0$. The sequence **converges** to $0$.
