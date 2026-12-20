---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q026"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 26
question_label: "9.8 Exercise 26"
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

26. State and prove a theorem analogous to that in Problem 25 for odd functions.

## Hint

Replace the hypothesis $f(-x) = f(x)$ by $f(-x) = -f(x)$ and repeat the coefficient comparison.

## Solution

The analogous theorem is: Let $f(x) = \sum a_n x^n$ be an odd function $(f(-x) = -f(x))$ for $x$ in $(-R, R)$. Then $a_n = 0$ for every even $n$.

Proof. For $x$ in $(-R, R)$,

$$f(-x) = \sum_{n=0}^{\infty} a_n (-1)^n x^n.$$

Since $f$ is odd, $f(-x) = -f(x) = \sum_{n=0}^{\infty} (-a_n) x^n$. The uniqueness of the coefficients of a power series gives

$$a_n (-1)^n = -a_n.$$

If $n$ is even, then $(-1)^n = 1$, so $a_n = -a_n$, which forces $a_n = 0$. For odd $n$ the relation reads $-a_n = -a_n$, which is automatic and places no restriction on the coefficient.
