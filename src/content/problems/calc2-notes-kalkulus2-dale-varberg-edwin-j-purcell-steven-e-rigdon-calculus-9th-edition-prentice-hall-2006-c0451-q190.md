---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q190"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "9.1 Exercise 25"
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

25. $1,\ \dfrac{2}{2^2-1^2},\ \dfrac{3}{3^2-2^2},\ \dfrac{4}{4^2-3^2},\ \ldots$

## Hint

The denominator is a difference of squares: $n^2-(n-1)^2 = 2n-1$.

## Solution

The pattern gives

$$a_n = \frac{n}{n^2-(n-1)^2} = \frac{n}{2n-1}.$$

Then

$$\lim_{n\to\infty}\frac{n}{2n-1} = \frac{1}{2}.$$

The sequence **converges** to $1/2$.
