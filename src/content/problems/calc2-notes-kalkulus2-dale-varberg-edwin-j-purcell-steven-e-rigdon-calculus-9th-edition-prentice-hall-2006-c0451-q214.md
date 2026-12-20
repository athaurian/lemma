---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q214"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 49
question_label: "9.1 Exercise 49"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

49. Prove that if $\lim_{n\to\infty} a_n = 0$ and $\{b_n\}$ is bounded then $\lim_{n\to\infty} a_nb_n = 0$.

## Hint

Bound $|b_n|$ by a constant and squeeze.

## Solution

Since $\{b_n\}$ is bounded, there is $M > 0$ with $|b_n| \le M$ for all $n$. Given $\varepsilon > 0$, use $a_n \to 0$ to find $N$ such that $|a_n| < \varepsilon/M$ for $n \ge N$. Then for $n \ge N$,

$$|a_nb_n| = |a_n|\,|b_n| < \frac{\varepsilon}{M}\cdot M = \varepsilon.$$

Therefore $a_nb_n \to 0$.
