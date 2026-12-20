---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q359"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "9.4 Exercise 36"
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

36. Prove that $\lim_{n \to \infty} (n!/n^{n}) = 0$ by considering the series $\sum n!/n^{n}$. *Hint:* Example 7, followed by $n$th-Term Test.

## Hint

Apply the Ratio Test to $\sum \frac{n!}{n^n}$. If the series converges, its terms must tend to $0$.

## Solution

Consider the series $\sum_{n=1}^{\infty} a_n$ with $a_n = \frac{n!}{n^{n}}$. The ratio of consecutive terms is

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^{n}}{n!} = \frac{n^{n}}{(n+1)^{n}} = \frac{1}{\left(1+\frac{1}{n}\right)^{n}}.$$

Since $\left(1+\frac{1}{n}\right)^{n} \to e$, the ratio tends to $\frac{1}{e} < 1$. By the Ratio Test the series $\sum \frac{n!}{n^{n}}$ converges.

Every convergent series has terms tending to $0$ ($n$th-Term Test). Therefore

$$\lim_{n \to \infty} \frac{n!}{n^{n}} = 0. \qquad \blacksquare$$
