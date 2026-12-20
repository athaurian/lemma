---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q454"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.6 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

Find the radius of convergence of
$$\sum_{n=1}^{\infty} \frac{1\cdot 2\cdot 3\cdots n}{1\cdot 3\cdot 5\cdots (2n-1)}x^{2n+1}$$

## Hint

Apply the Absolute Ratio Test and simplify the ratio of consecutive terms.

## Solution

Write the $n$th term as $u_n = \frac{n!}{(2n-1)!!}x^{2n+1}$, where $(2n-1)!! = 1\cdot3\cdots(2n-1)$. Then
$$\left|\frac{u_{n+1}}{u_n}\right| = \frac{n+1}{2n+1}|x|^2 \longrightarrow \frac{|x|^2}{2}.$$
By the Ratio Test the series converges when $\frac{|x|^2}{2} < 1$, that is $|x| < \sqrt2$, and diverges when $|x| > \sqrt2$. The radius of convergence is $\boxed{R = \sqrt2}$.
