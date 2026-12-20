---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q195"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 30
question_label: "9.1 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

In Problems 21-30, find an explicit formula $a_n = $ ____ for each sequence, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

30. $1 - \dfrac{1}{2},\ \dfrac{1}{2} - \dfrac{1}{3},\ \dfrac{1}{3} - \dfrac{1}{4},\ \dfrac{1}{4} - \dfrac{1}{5},\ \ldots$

## Hint

Each term is a difference of consecutive reciprocals.

## Solution

The pattern gives

$$a_n = \frac{1}{n} - \frac{1}{n+1} = \frac{1}{n(n+1)}.$$

Since $0 < a_n < 1/n^2$ and $1/n^2 \to 0$, we get $a_n \to 0$. The sequence **converges** to $0$.
