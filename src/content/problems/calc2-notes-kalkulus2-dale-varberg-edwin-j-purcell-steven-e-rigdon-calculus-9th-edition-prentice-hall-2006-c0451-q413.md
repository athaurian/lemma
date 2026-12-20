---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q413"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 40
question_label: "9.5 Exercise 40"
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

Discuss the convergence or divergence of
$$\frac{1}{\sqrt2 - 1} - \frac{1}{\sqrt2 + 1} + \frac{1}{\sqrt3 - 1} - \frac{1}{\sqrt3 + 1} + \frac{1}{\sqrt4 - 1} - \frac{1}{\sqrt4 + 1} + \cdots$$

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

Rationalize each term:
$$\frac{1}{\sqrt n - 1} = \frac{\sqrt n + 1}{n - 1}, \qquad \frac{1}{\sqrt n + 1} = \frac{\sqrt n - 1}{n - 1}.$$
Pairing consecutive terms with the same $n$,
$$\frac{1}{\sqrt n - 1} - \frac{1}{\sqrt n + 1} = \frac{2}{n - 1}.$$
So the series is $\sum_{n=2}^{\infty} \frac{2}{n-1} = 2\sum_{m=1}^{\infty} \frac{1}{m}$, a multiple of the harmonic series. It $\boxed{\text{diverges}}$ (its partial sums tend to $+\infty$).
