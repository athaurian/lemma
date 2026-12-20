---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q168"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.1 Exercise 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q168.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

3. $a_n = \dfrac{4n^2+2}{n^2+3n-1}$

## Hint

Compute the first five terms, then divide numerator and denominator by $n^2$.

## Solution

The first five terms are

$$2,\ 2,\ \frac{38}{17},\ \frac{22}{9},\ \frac{34}{13}.$$

Dividing by $n^2$,

$$\lim_{n\to\infty}\frac{4n^2+2}{n^2+3n-1} = \lim_{n\to\infty}\frac{4 + 2/n^2}{1 + 3/n - 1/n^2} = 4.$$

The sequence **converges** to $4$.
