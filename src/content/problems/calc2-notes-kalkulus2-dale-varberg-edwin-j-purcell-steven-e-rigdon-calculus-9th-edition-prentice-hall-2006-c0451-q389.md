---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q389"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "9.5 Exercise 16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{n}{10n^{1.1}+1}$$

## Hint

Compare the absolute series with a familiar one, and check whether the terms tend to zero.

## Solution

Let $b_n = \frac{n}{10n^{1.1}+1}$. Then $b_n \to 0$, and $b_n \sim \frac{1}{10}n^{-0.1}$ for large $n$. Moreover,
$$b_n = \frac{n^{-0.1}}{10 + n^{-1.1}},$$
and differentiating shows that $b_n$ decreases for $n \ge 2$: writing $b(x) = \frac{x}{10x^{1.1}+1}$ gives $b'(x) = \frac{1 - x^{1.1}}{(10x^{1.1}+1)^2} < 0$ for $x > 1$. The Alternating Series Test gives convergence.

For absolute convergence, compare with $\sum n^{-0.1}$: since $b_n \ge \frac{1}{11}n^{-0.1}$ for large $n$ and $\sum n^{-0.1}$ diverges ($p = 0.1 \le 1$), the absolute series diverges. The series is $\boxed{\text{conditionally convergent}}$.
