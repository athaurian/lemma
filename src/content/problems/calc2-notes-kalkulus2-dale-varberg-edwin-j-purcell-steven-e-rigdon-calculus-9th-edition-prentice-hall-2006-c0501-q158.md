---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q158"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 12
question_label: "Sample Test 12"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, determine whether the given series converges or diverges and, if it converges, find its sum.

$$\sum_{k=0}^{\infty}\cos k\pi$$

## Hint

Evaluate $\cos k\pi$ for consecutive $k$ and check the $k$th term test.

## Solution

Since $\cos k\pi = (-1)^k$, the series is
$$\sum_{k=0}^{\infty}(-1)^k = 1 - 1 + 1 - 1 + \cdots.$$
The $k$th term is $(-1)^k$, whose absolute value is $1$ for every $k$, so the terms do not tend to $0$. By the $k$th term test (the test for divergence), the series diverges.
