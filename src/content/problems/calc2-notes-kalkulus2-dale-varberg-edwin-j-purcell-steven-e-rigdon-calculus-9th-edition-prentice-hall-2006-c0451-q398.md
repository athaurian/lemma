---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q398"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "9.5 Exercise 25"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 488)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-30, classify each series as absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} (-1)^n \frac{\sin n}{n\sqrt{n}}$$

## Hint

Compare the absolute series with a familiar one, and check whether the terms tend to zero.

## Solution

Since $|\sin n| \le 1$,
$$\left|(-1)^n \frac{\sin n}{n\sqrt n}\right| \le \frac{1}{n^{3/2}},$$
and $\sum n^{-3/2}$ converges ($p = 3/2 > 1$). The absolute series converges, so the series is $\boxed{\text{absolutely convergent}}$.
