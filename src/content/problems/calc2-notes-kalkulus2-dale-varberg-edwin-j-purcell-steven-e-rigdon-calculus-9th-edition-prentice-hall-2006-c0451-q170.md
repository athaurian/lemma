---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q170"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 5
question_label: "9.1 Exercise 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q170.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

5. $a_n = \dfrac{n^3+3n^2+3n}{(n+1)^3}$

## Hint

Expand $(n+1)^3$ and compare it with the numerator.

## Solution

Since $(n+1)^3 = n^3+3n^2+3n+1$, the numerator is $(n+1)^3 - 1$, so

$$a_n = 1 - \frac{1}{(n+1)^3}.$$

The first five terms are

$$\frac{7}{8},\ \frac{26}{27},\ \frac{63}{64},\ \frac{124}{125},\ \frac{215}{216}.$$

Since $1/(n+1)^3 \to 0$, the sequence **converges** to $1$.
