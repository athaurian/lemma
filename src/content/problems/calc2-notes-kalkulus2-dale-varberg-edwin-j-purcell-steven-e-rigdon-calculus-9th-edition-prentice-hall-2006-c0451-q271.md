---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q271"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 45
question_label: "9.2 Exercise 45"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 471)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

45. Prove that if $\sum a_{n}$ diverges and $\sum b_{n}$ converges, then $\sum(a_{n} + b_{n})$ diverges.

## Hint

If the sum series converged, $a_n = (a_n + b_n) - b_n$ would express $\sum a_n$ as the difference of two convergent series.

## Solution

Suppose, for contradiction, that $\sum(a_n + b_n)$ converges. Since $\sum b_n$ converges, the difference of the two series would converge as well:

$$\sum a_{n} = \sum\big((a_{n} + b_{n}) - b_{n}\big).$$

Indeed the partial sums satisfy $\sum_{k=1}^{n} a_k = \sum_{k=1}^{n}(a_k + b_k) - \sum_{k=1}^{n} b_k$, and the right side converges. That contradicts the divergence of $\sum a_n$. Hence $\sum(a_n + b_n)$ diverges.
