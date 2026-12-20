---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q358"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 35
question_label: "9.4 Exercise 35"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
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

35. Let $a_{n} > 0$ and suppose that $\sum a_{n}$ converges. Prove that $\sum a_{n}^{2}$ converges.

## Hint

A convergent series has terms tending to $0$, so eventually $a_n \le 1$ and $a_n^2 \le a_n$.

## Solution

Since $\sum a_n$ converges, its terms must tend to $0$: $a_n \to 0$. Hence there is an index $N$ such that $0 < a_n \le 1$ for all $n \ge N$.

For $0 < a_n \le 1$ we have $a_n^{2} = a_n \cdot a_n \le a_n$. Therefore, for $n \ge N$,

$$0 \le a_n^{2} \le a_n.$$

Since $\sum_{n \ge N} a_n$ converges, the Ordinary Comparison Test gives that $\sum_{n \ge N} a_n^{2}$ converges. Adding the finitely many initial terms, $\sum a_n^{2}$ converges. $\blacksquare$
