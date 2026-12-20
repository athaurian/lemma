---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q416"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 43
question_label: "9.5 Exercise 43"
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

Show that $\int_0^{\infty} |\sin x|/x\, dx$ diverges.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

On the interval $[k\pi, (k+1)\pi]$,
$$\int_{k\pi}^{(k+1)\pi} \frac{|\sin x|}{x}dx \ge \frac{1}{(k+1)\pi}\int_0^{\pi} \sin x\, dx = \frac{2}{(k+1)\pi}.$$
Summing over $k = 0, 1, 2, \ldots$ gives a multiple of the harmonic series, which diverges. Hence $\int_0^{\infty} \frac{|\sin x|}{x}dx = \infty$: the integral diverges.
