---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q197"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.1 Exercise 32"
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

In Problems 31-36, write the first four terms of the sequence $\{a_n\}$. Then use Theorem D to show that the sequence converges.

32. $a_n = \dfrac{n}{n+1}\left(2 - \dfrac{1}{n^2}\right)$

## Hint

Show the terms increase and stay below $2$.

## Solution

The first four terms are

$$\frac{1}{2},\ \frac{7}{6},\ \frac{17}{12},\ \frac{31}{20}.$$

Since $0 < \dfrac{n}{n+1} < 1$ and $2 - \dfrac{1}{n^2} < 2$, the sequence is bounded above by $2$. Also $\dfrac{n}{n+1}$ increases and $2 - \dfrac{1}{n^2}$ increases, so their product increases. By Theorem D the sequence converges, and

$$\lim_{n\to\infty}\left[\frac{n}{n+1}\left(2-\frac{1}{n^2}\right)\right] = 1 \cdot 2 = 2.$$
