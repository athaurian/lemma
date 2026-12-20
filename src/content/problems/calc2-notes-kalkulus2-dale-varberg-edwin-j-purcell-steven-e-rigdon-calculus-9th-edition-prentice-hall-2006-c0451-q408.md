---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q408"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.5 Exercise 35"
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

Show that the alternating harmonic series
$$1 - \frac12 + \frac13 - \frac14 + \frac15 - \frac16 + \cdots$$
(whose sum is actually $\ln 2 \approx 0.69$) can be rearranged to converge to $1.3$ by using the following steps.

(a) Take enough of the positive terms $1 + \frac13 + \frac15 + \cdots$ to just exceed $1.3$.

(b) Now add enough of the negative terms $-\frac12 - \frac14 - \frac16 - \cdots$ so that the partial sum $S_n$ falls just below $1.3$.

(c) Add just enough more positive terms to again exceed $1.3$, and so on.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

By Problem 33, the positive terms and the negative terms of the alternating harmonic series both form divergent series, and the individual terms tend to $0$. This makes the described procedure possible and convergent to $1.3$:

- In step (a) the positive-term series diverges, so finitely many positive terms push the partial sum above $1.3$.
- In step (b) the negative-term series diverges, so finitely many negative terms pull it below $1.3$.
- Repeating is always possible, and the partial sums oscillate about $1.3$.

The overshoot in each step is less than the last term used, and the terms tend to $0$. Hence the partial sums after each step converge to $1.3$: if $S$ is a partial sum at the end of a step, then $|S - 1.3|$ is bounded by the size of the last term added in that step, which tends to $0$. So the rearranged series converges to $1.3$.
