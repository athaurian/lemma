---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q171"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "9.1 Exercise 6"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q171.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

6. $a_n = \dfrac{\sqrt{3n^2+2}}{2n+1}$

## Hint

Compute the first five terms, then divide numerator and denominator by $n$.

## Solution

The first five terms are

$$\frac{\sqrt{5}}{3},\ \frac{\sqrt{14}}{5},\ \frac{\sqrt{29}}{7},\ \frac{5\sqrt{2}}{9},\ \frac{\sqrt{77}}{11}.$$

Dividing numerator and denominator by $n$,

$$\lim_{n\to\infty}\frac{\sqrt{3n^2+2}}{2n+1} = \lim_{n\to\infty}\frac{\sqrt{3 + 2/n^2}}{2 + 1/n} = \frac{\sqrt{3}}{2}.$$

The sequence **converges** to $\sqrt{3}/2$.
