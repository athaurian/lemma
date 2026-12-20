---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q025"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 25
question_label: "9.8 Exercise 25"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

25. Let $f(x) = \sum a_n x^n$ be an even function $(f(-x) = f(x))$ for $x$ in $(-R, R)$. Prove that $a_n = 0$ if $n$ is odd. Hint: Use the Uniqueness Theorem.

## Hint

Compare the coefficient of $x^n$ in the series for $f(-x)$ and in the series for $f(x)$.

## Solution

For $x$ in $(-R, R)$,

$$f(-x) = \sum_{n=0}^{\infty} a_n (-x)^n = \sum_{n=0}^{\infty} a_n (-1)^n x^n.$$

Because $f$ is even, $f(-x) = f(x) = \sum a_n x^n$ for every $x$ in $(-R, R)$. By the uniqueness of the coefficients of a power series, the coefficient of $x^n$ in $f(-x)$ must equal the coefficient of $x^n$ in $f(x)$, that is,

$$a_n (-1)^n = a_n.$$

If $n$ is odd, then $(-1)^n = -1$, so $-a_n = a_n$, which forces $2a_n = 0$ and therefore $a_n = 0$.
