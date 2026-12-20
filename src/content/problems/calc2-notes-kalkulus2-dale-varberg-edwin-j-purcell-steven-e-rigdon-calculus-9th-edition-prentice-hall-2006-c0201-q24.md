---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q24"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 24
question_label: "3.7 Exercise 24"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In applying Newton's Method to solve $f(x) = 0$, one can usually tell by simply looking at the numbers $x_1, x_2, x_3, \ldots$ whether the sequence is converging. But even if it converges, say to $\bar{x}$, can we be sure that $\bar{x}$ is a solution? Show that the answer is yes provided $f$ and $f'$ are continuous at $\bar{x}$ and $f'(\bar{x}) \neq 0$.

## Hint

Take the limit of both sides of the Newton relation $f(x_n) = f'(x_n)(x_n - x_{n+1})$.

## Solution

Newton's Method gives the iteration
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)},$$
which can be rearranged as
$$f(x_n) = f'(x_n)(x_n - x_{n+1}).$$
Suppose $x_n \to \bar{x}$. Then also $x_{n+1} \to \bar{x}$ (the tail of a convergent sequence converges to the same limit), and $x_n - x_{n+1} \to 0$.

Because $f$ and $f'$ are continuous at $\bar{x}$,
$$f(\bar{x}) = \lim_{n\to\infty} f(x_n) = \lim_{n\to\infty} f'(x_n)(x_n - x_{n+1}) = f'(\bar{x}) \cdot 0 = 0.$$
Hence $\bar{x}$ is a solution of $f(x) = 0$. The condition $f'(\bar{x}) \neq 0$ is exactly what makes the limit argument valid (it also guarantees the root is a simple one, so Newton's Method converges rapidly near it).
