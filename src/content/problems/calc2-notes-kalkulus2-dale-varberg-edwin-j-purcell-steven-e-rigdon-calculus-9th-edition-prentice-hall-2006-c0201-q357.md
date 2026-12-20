---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q357"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.2 - The Definite Integral"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 39
question_label: "4.2 Exercise 39"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 241)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the function $f$ defined by
$$f(x) = \begin{cases} 1 & \text{if } x \text{ is rational} \\ 0 & \text{if } x \text{ is irrational} \end{cases}$$
is not integrable on $[0, 1]$. Hint: Show that no matter how small the norm of the partition, $\|P\|$, the Riemann sum can be made to have value either 0 or 1.

## Hint

Every interval of positive length contains both rational and irrational numbers.

## Solution

Let $P$ be any partition of $[0,1]$ into subintervals of positive length. Each subinterval $[x_{i-1}, x_i]$ contains both rational and irrational numbers.

- Choosing each sample point $\bar x_i$ rational gives
$$R_P = \sum_{i=1}^{n} f(\bar x_i)\Delta x_i = \sum_{i=1}^{n} 1\cdot\Delta x_i = 1.$$
- Choosing each sample point $\bar x_i$ irrational gives
$$R_P = \sum_{i=1}^{n} 0\cdot\Delta x_i = 0.$$

Hence for every partition, however small $\|P\|$, the Riemann sum can be made equal to either $0$ or $1$. A definite integral would require all Riemann sums to approach a single number as $\|P\| \to 0$, which is impossible. Therefore $f$ is not integrable on $[0,1]$.
