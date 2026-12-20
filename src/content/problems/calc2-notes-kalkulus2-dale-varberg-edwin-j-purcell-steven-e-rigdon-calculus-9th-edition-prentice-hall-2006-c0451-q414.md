---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q414"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "9.5 Exercise 41"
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

Prove that if $\sum_{k=1}^{\infty} a_k^2$ and $\sum_{k=1}^{\infty} b_k^2$ both converge then $\sum_{k=1}^{\infty} a_k b_k$ converges absolutely. Hint: First show that $2|a_k b_k| \le a_k^2 + b_k^2$.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

For any real numbers $a_k, b_k$, the identity
$$(|a_k| - |b_k|)^2 = a_k^2 - 2|a_k b_k| + b_k^2 \ge 0$$
gives $2|a_k b_k| \le a_k^2 + b_k^2$.

Since $\sum a_k^2$ and $\sum b_k^2$ both converge, $\sum (a_k^2 + b_k^2)$ converges. By the comparison test, $\sum 2|a_k b_k|$ converges, hence $\sum |a_k b_k|$ converges. That is, $\sum a_k b_k$ converges absolutely.
