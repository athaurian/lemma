---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q210"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 45
question_label: "9.1 Exercise 45"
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

45. Using the definition of limit, prove that $\lim_{n\to\infty} n/(n+1) = 1$; that is, for a given $\varepsilon > 0$, find $N$ such that $n \ge N \Rightarrow |n/(n+1) - 1| < \varepsilon$.

## Hint

Simplify the difference, then solve $1/(n+1) < \varepsilon$ for $n$.

## Solution

For $n \ge 1$,

$$\left|\frac{n}{n+1} - 1\right| = \left|\frac{n - (n+1)}{n+1}\right| = \frac{1}{n+1}.$$

Given $\varepsilon > 0$, choose $N$ with $N+1 > 1/\varepsilon$, for example $N = \lceil 1/\varepsilon \rceil$. Then for $n \ge N$,

$$\left|\frac{n}{n+1} - 1\right| = \frac{1}{n+1} \le \frac{1}{N+1} < \varepsilon.$$

This is exactly the definition of $\lim_{n\to\infty} n/(n+1) = 1$.
