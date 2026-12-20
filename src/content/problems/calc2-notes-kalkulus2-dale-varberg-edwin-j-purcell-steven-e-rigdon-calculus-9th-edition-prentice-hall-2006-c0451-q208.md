---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q208"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 43
question_label: "9.1 Exercise 43"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Find

$$\lim_{n\to\infty}\sum_{k=1}^{n}\left(\sin\frac{k}{n}\right)\frac{1}{n}$$

Hint: Write an equivalent definite integral.

## Hint

Recognize a right-endpoint Riemann sum for a function on $[0,1]$.

## Solution

With $x_k = k/n$ and $\Delta x = 1/n$, the sum is the right-endpoint Riemann sum of $f(x) = \sin x$ on $[0,1]$:

$$\sum_{k=1}^{n}\sin(x_k)\,\Delta x \longrightarrow \int_0^1 \sin x\,dx.$$

Since $\int_0^1 \sin x\,dx = \left[-\cos x\right]_0^1 = 1 - \cos 1$,

$$\lim_{n\to\infty}\sum_{k=1}^{n}\left(\sin\frac{k}{n}\right)\frac{1}{n} = 1 - \cos 1.$$
