---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q179"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 14
question_label: "9.1 Exercise 14"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q179.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 462)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-20, an explicit formula for $a_n$ is given. Write the first five terms of $\{a_n\}$, determine whether the sequence converges or diverges, and, if it converges, find $\lim_{n\to\infty} a_n$.

14. $a_n = \left(\dfrac{1}{4}\right)^n + 3^{n/2}$

## Hint

Treat the two summands separately: $3^{n/2} = (\sqrt{3})^n$.

## Solution

The first five terms are

$$\frac{1}{4}+\sqrt{3},\ \frac{1}{16}+3,\ \frac{1}{64}+3\sqrt{3},\ \frac{1}{256}+9,\ \frac{1}{1024}+9\sqrt{3}.$$

The first summand $(1/4)^n \to 0$, but $3^{n/2} = (\sqrt{3})^n \to \infty$ since $\sqrt{3} > 1$. Hence $a_n \to \infty$ and the sequence **diverges**.
