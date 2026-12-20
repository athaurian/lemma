---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q201"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "9.1 Exercise 36"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

36. $a_1 = 2,\ a_{n+1} = \dfrac{1}{2}\left(a_n + \dfrac{2}{a_n}\right)$

## Hint

Use $a_{n+1} = \frac{1}{2}(a_n + 2/a_n) \ge \sqrt{2}$ (AM-GM) and show the terms decrease.

## Solution

The first four terms are

$$2,\ \frac{3}{2},\ \frac{17}{12},\ \frac{577}{408}.$$

By AM-GM, $a_{n+1} = \frac{1}{2}\left(a_n + \frac{2}{a_n}\right) \ge \sqrt{2}$ for every $n$, so the sequence is bounded below by $\sqrt{2}$. Also

$$a_{n+1} - a_n = \frac{1}{2}\left(\frac{2}{a_n} - a_n\right) = \frac{2 - a_n^2}{2a_n} \le 0,$$

so the sequence decreases. By Theorem D it converges; if $L$ is the limit, $L = \frac{1}{2}(L + 2/L)$, so $L^2 = 2$ and $L = \sqrt{2}$ (positive).
