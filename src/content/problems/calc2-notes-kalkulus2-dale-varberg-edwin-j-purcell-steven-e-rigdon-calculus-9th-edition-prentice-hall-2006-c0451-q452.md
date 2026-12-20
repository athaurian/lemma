---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q452"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 29
question_label: "9.6 Exercise 29"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 492)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

From Example 3, we know that $\sum x^n/n!$ converges for all $x$. Why can we conclude that $\lim_{n\to\infty} x^n/n! = 0$ for all $x$?

## Hint

Use the fact that the terms of a convergent series must tend to zero.

## Solution

If a series $\sum u_n$ converges, then its $n$th term must satisfy $u_n \to 0$ (the $n$th-term test). The series $\sum_{n=0}^{\infty} \frac{x^n}{n!}$ converges for every $x$, so its terms satisfy
$$\lim_{n\to\infty} \frac{x^n}{n!} = 0$$
for every $x$.
