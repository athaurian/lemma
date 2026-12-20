---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q211"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 46
question_label: "9.1 Exercise 46"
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

46. As in Problem 45, prove that $\lim_{n\to\infty} n/(n^2+1) = 0$.

## Hint

Bound $n/(n^2+1)$ by $1/n$.

## Solution

For $n \ge 1$,

$$\left|\frac{n}{n^2+1} - 0\right| = \frac{n}{n^2+1} < \frac{n}{n^2} = \frac{1}{n}.$$

Given $\varepsilon > 0$, choose $N > 1/\varepsilon$. For $n \ge N$,

$$\frac{n}{n^2+1} < \frac{1}{n} \le \frac{1}{N} < \varepsilon,$$

so $\lim_{n\to\infty} n/(n^2+1) = 0$.
