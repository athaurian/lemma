---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q404"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 31
question_label: "9.5 Exercise 31"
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

Prove that if $\sum a_n$ diverges, so does $\sum |a_n|$.

## Hint

Prove the contrapositive, using comparison with $2|a_n|$.

## Solution

We prove the contrapositive: if $\sum |a_n|$ converges, then $\sum a_n$ converges.

Indeed, $-|a_n| \le a_n \le |a_n|$, so $0 \le a_n + |a_n| \le 2|a_n|$. Since $\sum 2|a_n|$ converges, the comparison test gives that $\sum (a_n + |a_n|)$ converges. Then
$$\sum a_n = \sum \left[(a_n + |a_n|) - |a_n|\right]$$
is a difference of two convergent series, hence converges.

Therefore, if $\sum a_n$ diverges, $\sum |a_n|$ must diverge.
