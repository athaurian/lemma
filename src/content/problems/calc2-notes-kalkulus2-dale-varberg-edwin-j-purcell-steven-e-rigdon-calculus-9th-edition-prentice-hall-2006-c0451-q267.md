---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q267"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 41
question_label: "9.2 Exercise 41"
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

41. Prove: If $\displaystyle\sum_{k=1}^{\infty} a_{k}$ diverges, so does $\displaystyle\sum_{k=1}^{\infty} ca_{k}$ for $c \neq 0$.

## Hint

Compare the partial sums $T_n = cS_n$ of the two series.

## Solution

Let $S_n = \sum_{k=1}^{n} a_k$ and $T_n = \sum_{k=1}^{n} ca_k = cS_n$ be the partial sums. Suppose, for contradiction, that $\sum ca_k$ converges, say $T_n \to T$. Since $c \neq 0$,

$$S_n = \frac{T_n}{c} \longrightarrow \frac{T}{c},$$

so $\sum a_k$ would converge, contrary to the hypothesis. Hence $\sum ca_k$ diverges.
