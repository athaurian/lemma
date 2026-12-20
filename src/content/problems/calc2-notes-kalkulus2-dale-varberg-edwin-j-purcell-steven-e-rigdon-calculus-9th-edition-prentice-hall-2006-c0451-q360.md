---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q360"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 37
question_label: "9.4 Exercise 37"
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

37. Prove that if $a_{n} \ge 0$, $b_{n} > 0$, $\lim_{n \to \infty} a_{n}/b_{n} = 0$, and $\sum b_{n}$ converges then $\sum a_{n}$ converges.

## Hint

For large $n$, $\frac{a_n}{b_n} \le 1$, so $a_n \le b_n$.

## Solution

Since $\frac{a_n}{b_n} \to 0$, for $\epsilon = 1$ there is $N$ such that $0 \le \frac{a_n}{b_n} < 1$ for all $n \ge N$. Hence

$$0 \le a_n < b_n \qquad (n \ge N).$$

Since $\sum b_n$ converges, $\sum_{n \ge N} a_n$ converges by the Ordinary Comparison Test. Adding the finitely many initial terms, $\sum a_n$ converges. $\blacksquare$

(Equivalently, this is the Limit Comparison Test with limit $0$ and a convergent comparison series.)
