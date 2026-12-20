---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q368"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 45
question_label: "9.4 Exercise 45"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

45. Give conditions on $p$ that determine the convergence or divergence of $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p}}\left(1+\frac{1}{2^{p}}+\frac{1}{3^{p}}+\cdots+\frac{1}{n^{p}}\right)$.

## Hint

Let $S_n = \sum_{k=1}^{n} \frac{1}{k^{p}}$ and split on whether $S_n$ stays bounded.

## Solution

Let $S_n = \sum_{k=1}^{n}\frac{1}{k^{p}}$, so the general term is $\frac{S_n}{n^{p}}$.

**If $p > 1$:** the $p$-series converges, so $S_n$ is bounded, $S_n \le \zeta(p)$. Hence

$$0 < \frac{S_n}{n^{p}} \le \frac{\zeta(p)}{n^{p}},$$

and $\sum \frac{1}{n^{p}}$ converges since $p > 1$. The series converges by comparison.

**If $p \le 1$:** then $S_n \ge 1$ for every $n$, so

$$\frac{S_n}{n^{p}} \ge \frac{1}{n^{p}} \ge \frac{1}{n},$$

and the harmonic series diverges. The series diverges by comparison.

Therefore the series converges exactly when $p > 1$.
