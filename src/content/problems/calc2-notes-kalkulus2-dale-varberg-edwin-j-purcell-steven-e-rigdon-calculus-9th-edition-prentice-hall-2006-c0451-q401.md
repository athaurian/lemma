---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q401"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 28
question_label: "9.5 Exercise 28"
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

$$\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{\sqrt{n+1}+\sqrt{n}}$$

## Hint

Compare the absolute series with a familiar one, and check whether the terms tend to zero.

## Solution

Rationalize:
$$\frac{1}{\sqrt{n+1}+\sqrt n} = \sqrt{n+1}-\sqrt n.$$
The sizes $\sqrt{n+1}-\sqrt n = \frac{1}{\sqrt{n+1}+\sqrt n}$ decrease to $0$, so the Alternating Series Test gives convergence.

For absolute convergence, note that $\sqrt{n+1}+\sqrt n < 2\sqrt{n+1}$, so
$$\sqrt{n+1}-\sqrt n > \frac{1}{2\sqrt{n+1}},$$
and the absolute series diverges by comparison with the harmonic series. The series is $\boxed{\text{conditionally convergent}}$.
