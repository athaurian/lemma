---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q411"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "9.5 Exercise 38"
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

Show that a conditionally convergent series can be rearranged so as to diverge.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

Let $\sum a_n$ be conditionally convergent. By Problem 34 the positive terms diverge and the negative terms diverge.

Rearrange as follows: add positive terms until the partial sum exceeds $1$, then add one negative term, then add positive terms until the partial sum exceeds $2$, then one negative term, then until it exceeds $3$, and so on. Each block of positive terms is finite because the positive-term series diverges, and only one negative term is used between blocks.

The resulting partial sums tend to $+\infty$: after the $k$th positive block, the partial sum is at least $k$ minus the at most $k$ negative terms added so far, each of which shrinks the sum by a bounded amount, so the sequence is unbounded above. Hence the rearranged series diverges.
