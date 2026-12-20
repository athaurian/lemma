---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q391"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 34
question_label: "4.3 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q391.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 33-36, use the Interval Additive Property and linearity to evaluate $\int_0^4 f(x)\,dx$. Begin by drawing a graph of $f$.

$$f(x) = \begin{cases} 1 & \text{if } 0 \le x < 1 \\ x & \text{if } 1 \le x < 2 \\ 4 - x & \text{if } 2 \le x \le 4 \end{cases}$$

## Hint

Split the integral at $x = 1$ and $x = 2$ and use areas.

## Solution

$$\int_0^4 f(x)\,dx = \int_0^1 1\,dx + \int_1^2 x\,dx + \int_2^4 (4-x)\,dx = 1 + \frac32 + 2 = \boxed{\frac92}.$$
