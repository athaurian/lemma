---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q280"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 28
question_label: "4.1 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a derivation like that in Problem 25 to obtain a formula for the **arithmetic sum**:
$$\sum_{k=0}^{n}(a + kd) = a + (a+d) + (a+2d) + \cdots + (a+nd)$$

## Hint

Write the sum forwards and backwards, then add.

## Solution

Let
$$
\begin{aligned}
S &= a + (a+d) + (a+2d) + \cdots + (a+nd), \\
S &= (a+nd) + (a+(n-1)d) + \cdots + a.
\end{aligned}
$$
Adding term by term, each of the $n+1$ columns sums to $2a + nd$:
$$2S = (n+1)(2a + nd) \quad\Longrightarrow\quad S = \boxed{\frac{(n+1)(2a + nd)}{2}}.$$
Equivalently, $S = (n+1)\cdot\frac{\text{first} + \text{last}}{2}$.
