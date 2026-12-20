---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q199"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.1 Exercise 34"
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

34. $a_n = 1 + \dfrac{1}{2!} + \dfrac{1}{3!} + \cdots + \dfrac{1}{n!}$

## Hint

Each new term is positive, and $n! \ge 2^{n-1}$ bounds the tails by a geometric series.

## Solution

The first four terms are

$$1,\ \frac{3}{2},\ \frac{5}{3},\ \frac{41}{24}.$$

Since $a_{n+1} = a_n + \dfrac{1}{(n+1)!} > a_n$, the sequence increases. For the bound, $k! \ge 2^{k-1}$ for $k \ge 1$, so

$$a_n \le 1 + \frac{1}{2} + \frac{1}{4} + \cdots + \frac{1}{2^{n-1}} < 2.$$

By Theorem D the sequence converges, and its limit is $e - 1 \approx 1.71828$.
