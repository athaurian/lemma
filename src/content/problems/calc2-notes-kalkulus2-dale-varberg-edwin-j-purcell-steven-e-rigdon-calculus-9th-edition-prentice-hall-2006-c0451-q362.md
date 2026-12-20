---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q362"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "9.4 Exercise 39"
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

39. Suppose that $\lim_{n \to \infty} na_{n} = 1$. Prove that $\sum a_{n}$ diverges.

## Hint

For large $n$, $na_n > \frac{1}{2}$, so $a_n > \frac{1}{2n}$. Compare with the harmonic series.

## Solution

Since $n a_n \to 1$, taking $\epsilon = \frac{1}{2}$ gives an $N$ with $n a_n > \frac{1}{2}$ for all $n \ge N$. Hence

$$a_n > \frac{1}{2n} \qquad (n \ge N).$$

The harmonic series $\sum \frac{1}{n}$ diverges, so $\sum \frac{1}{2n}$ diverges, and by the Ordinary Comparison Test $\sum a_n$ diverges. $\blacksquare$
