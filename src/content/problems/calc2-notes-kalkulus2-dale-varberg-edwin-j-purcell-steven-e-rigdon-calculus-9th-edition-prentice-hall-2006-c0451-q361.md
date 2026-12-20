---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q361"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 38
question_label: "9.4 Exercise 38"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 483)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

38. Prove that if $a_{n} \ge 0$, $b_{n} > 0$, $\lim_{n \to \infty} a_{n}/b_{n} = \infty$, and $\sum b_{n}$ diverges then $\sum a_{n}$ diverges.

## Hint

For large $n$, $\frac{a_n}{b_n} \ge 1$, so $a_n \ge b_n$.

## Solution

Since $\frac{a_n}{b_n} \to \infty$, there is $N$ such that $\frac{a_n}{b_n} \ge 1$ for all $n \ge N$. Hence

$$a_n \ge b_n \ge 0 \qquad (n \ge N).$$

If $\sum a_n$ converged, then $\sum_{n \ge N} b_n$ would converge by comparison, contradicting the divergence of $\sum b_n$. Therefore $\sum a_n$ diverges. $\blacksquare$
