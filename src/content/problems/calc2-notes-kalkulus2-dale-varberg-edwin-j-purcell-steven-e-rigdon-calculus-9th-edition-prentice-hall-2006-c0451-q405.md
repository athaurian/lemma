---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q405"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.5 Exercise 32"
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

Give an example of two series $\sum a_n$ and $\sum b_n$, both convergent, such that $\sum a_n b_n$ diverges.

## Hint

Look for a convergent alternating series whose product is the harmonic series.

## Solution

Take $a_n = b_n = \frac{(-1)^n}{\sqrt n}$. Both $\sum a_n$ and $\sum b_n$ converge by the Alternating Series Test, since $\frac{1}{\sqrt n}$ decreases to $0$.

But
$$a_n b_n = \frac{1}{n},$$
so $\sum a_n b_n$ is the harmonic series, which diverges.
