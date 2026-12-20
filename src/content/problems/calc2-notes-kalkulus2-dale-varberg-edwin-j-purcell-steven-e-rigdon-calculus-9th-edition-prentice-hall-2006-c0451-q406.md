---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q406"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.5 Exercise 33"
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

Show that the positive terms of the alternating harmonic series form a divergent series. Show the same for the negative terms.

## Hint

Split the series into positive and negative parts and compare with the harmonic series.

## Solution

The positive terms are $1 + \frac13 + \frac15 + \cdots = \sum_{k=1}^{\infty} \frac{1}{2k-1}$. Since $\frac{1}{2k-1} \ge \frac{1}{2k}$, the partial sums satisfy
$$\sum_{k=1}^{N} \frac{1}{2k-1} \ge \frac{1}{2}\sum_{k=1}^{N} \frac{1}{k},$$
and the harmonic partial sums are unbounded, so the positive-term series diverges.

The negative terms are $-\left(\frac12 + \frac14 + \frac16 + \cdots\right) = -\frac12\sum_{k=1}^{\infty}\frac1k$, a multiple of the harmonic series, so they diverge as well.
