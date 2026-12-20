---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q364"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "9.4 Exercise 41"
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

41. **Root Test** Prove that if $a_{n} > 0$ and $\lim_{n \to \infty} (a_{n})^{1/n} = R$ then $\sum a_{n}$ converges if $R < 1$ and diverges if $R > 1$.

## Hint

Compare $a_n$ with $r^n$: if $R < r < 1$ then eventually $a_n < r^n$.

## Solution

Let $R = \lim_{n \to \infty} a_n^{1/n}$.

**Case $R < 1$.** Choose $r$ with $R < r < 1$. Since $a_n^{1/n} \to R < r$, there is $N$ such that $a_n^{1/n} < r$, hence $a_n < r^{n}$, for all $n \ge N$. The geometric series $\sum r^{n}$ converges because $0 < r < 1$, so $\sum a_n$ converges by the Ordinary Comparison Test.

**Case $R > 1$.** Choose $r$ with $1 < r < R$. Eventually $a_n^{1/n} > r > 1$, hence $a_n > 1$. The terms do not tend to $0$, so $\sum a_n$ diverges by the $n$th-Term Test. $\blacksquare$

(The test gives no conclusion when $R = 1$.)
