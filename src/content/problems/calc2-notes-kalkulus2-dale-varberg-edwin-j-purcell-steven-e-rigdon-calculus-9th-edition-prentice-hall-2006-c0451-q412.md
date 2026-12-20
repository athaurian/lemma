---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q412"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.5 - Alternating Series, Absolute Convergence, and Conditional Convergence"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 39
question_label: "9.5 Exercise 39"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

Show that $\lim_{n\to\infty} a_n = 0$ is not sufficient to guarantee the convergence of the alternating series $\sum (-1)^{n+1} a_n$. Hint: Alternate the terms of $\sum 1/n$ and $\sum (-1/n^2)$.

## Hint

Use the divergence of the positive and negative parts, and the fact that the individual terms tend to zero.

## Solution

Define
$$a_n = \begin{cases} \frac{1}{n} & n \text{ odd}, \\[2pt] \frac{1}{n^2} & n \text{ even}. \end{cases}$$
Then $a_n \to 0$. But
$$\sum_{n=1}^{\infty} (-1)^{n+1} a_n = \sum_{k=1}^{\infty} \frac{1}{2k-1} - \sum_{k=1}^{\infty} \frac{1}{(2k)^2}.$$
The first sum diverges (odd harmonic terms) while the second converges, so the partial sums of the alternating series tend to $+\infty$. The series diverges even though $a_n \to 0$, so the limit condition alone is not sufficient: the alternating series test also needs the terms $a_n$ to decrease.
