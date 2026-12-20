---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q457"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.6 - Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.6 Exercise 34"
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

Suppose that $\sum_{n=0}^{\infty} a_n(x-3)^n$ converges at $x = -1$. Why can you conclude that it converges at $x = 6$? Can you be sure that it converges at $x = 7$? Explain.

## Hint

Convergence at a point gives a lower bound on the radius.

## Solution

At $x = -1$ the distance from the center is $|-1 - 3| = 4$. If a power series converges at a point, it converges absolutely everywhere inside that distance, so the radius of convergence satisfies $R \ge 4$. Since $6$ is at distance $3 < 4 \le R$ from the center, the series converges (absolutely) at $x = 6$.

We cannot be sure at $x = 7$, which is at distance $4$: it lies on the boundary when $R = 4$. For example, $\sum \frac{(x-3)^n}{n\,4^n}$ converges at $x = -1$ (alternating harmonic series) but diverges at $x = 7$ (harmonic series), while $\sum \frac{(x-3)^n}{n^2 4^n}$ converges at both. So convergence at $x = 7$ depends on the series.
