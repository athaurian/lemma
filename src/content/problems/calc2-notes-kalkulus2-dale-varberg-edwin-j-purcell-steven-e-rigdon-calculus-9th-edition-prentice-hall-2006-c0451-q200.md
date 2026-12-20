---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q200"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.1 Exercise 35"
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

35. $a_1 = 1,\ a_{n+1} = 1 + \dfrac{1}{2}a_n$

## Hint

Prove $a_n < 2$ by induction, and note each term exceeds the previous one.

## Solution

The first four terms are

$$1,\ \frac{3}{2},\ \frac{7}{4},\ \frac{15}{8}.$$

By induction $a_n < 2$: it is true for $n = 1$, and if $a_n < 2$ then $a_{n+1} = 1 + a_n/2 < 2$. Also $a_{n+1} - a_n = 1 - a_n/2 > 0$, so the sequence increases and is bounded above by $2$. By Theorem D it converges; if $L$ is the limit, $L = 1 + L/2$, hence $L = 2$.
