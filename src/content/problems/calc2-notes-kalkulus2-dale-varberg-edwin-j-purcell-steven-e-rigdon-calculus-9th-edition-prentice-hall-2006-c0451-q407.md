---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q407"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 34
question_label: "9.5 Exercise 34"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

Show that the results in Problem 33 hold for any conditionally convergent series.

## Hint

Split the series into positive and negative parts and compare with the harmonic series.

## Solution

Let $\sum a_n$ be conditionally convergent, and split it into its positive and negative parts: write $p_n = \max(a_n, 0)$ and $N_n = \max(-a_n, 0)$, so $a_n = p_n - N_n$ and $|a_n| = p_n + N_n$. Let $P = \sum p_n$ and $N = \sum N_n$, series of nonnegative terms, so each either converges or diverges to $+\infty$.

- If both $P$ and $N$ converged, then $\sum |a_n| = P + N$ would converge, contradicting conditional convergence.
- If $P$ converged and $N$ diverged, then $\sum a_n = P - N$ would diverge to $-\infty$, contradicting convergence. Similarly, $P$ diverging and $N$ converging would give divergence to $+\infty$.

Hence both $P$ and $N$ diverge, that is, both the positive terms and the negative terms form divergent series.
