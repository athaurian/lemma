---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q453"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 30
question_label: "9.6 Exercise 30"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

Let $k$ be an arbitrary number and $-1 < x < 1$. Prove that
$$\lim_{n\to\infty} \frac{k(k-1)(k-2)\cdots(k-n)}{n!}x^n = 0.$$
Hint: See Problem 29.

## Hint

Apply the Ratio Test to the series with these terms, then use Problem 29.

## Solution

Let $a_n = \frac{k(k-1)(k-2)\cdots(k-n)}{n!}x^n$. Then $a_{n+1} = \frac{k(k-1)\cdots(k-n)(k-n-1)}{(n+1)!}x^{n+1}$, so
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{|k-n-1|}{n+1}|x|.$$
As $n \to \infty$ this ratio tends to $|x| < 1$, so by the Ratio Test the series $\sum a_n$ converges absolutely. By the $n$th-term test (see Problem 29), $a_n \to 0$, which is the required limit.
