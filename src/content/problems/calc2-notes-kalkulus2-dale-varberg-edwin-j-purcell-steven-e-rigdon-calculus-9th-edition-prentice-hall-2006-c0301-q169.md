---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q169"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q169.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Find and graph the CDF for the random variable $X$ in Problem 2.

## Hint

The CDF accumulates the probabilities of the values at or below $x$. In Problem 2 the values are 0, 1, 2, 3, 4 with probabilities 0.70, 0.15, 0.05, 0.05, 0.05.

## Solution

From Problem 2, $X$ takes 0, 1, 2, 3, 4 with probabilities 0.70, 0.15, 0.05, 0.05, 0.05. Accumulating:

- For $x < 0$: $F(x) = 0$.
- For $0 \le x < 1$: $F(x) = 0.70$.
- For $1 \le x < 2$: $F(x) = 0.70 + 0.15 = 0.85$.
- For $2 \le x < 3$: $F(x) = 0.85 + 0.05 = 0.90$.
- For $3 \le x < 4$: $F(x) = 0.90 + 0.05 = 0.95$.
- For $x \ge 4$: $F(x) = 0.95 + 0.05 = 1$.

So
$$F(x) = \begin{cases} 0, & x < 0 \\ 0.70, & 0 \le x < 1 \\ 0.85, & 1 \le x < 2 \\ 0.90, & 2 \le x < 3 \\ 0.95, & 3 \le x < 4 \\ 1, & x \ge 4 \end{cases}$$

To graph it, draw a step function with horizontal treads at heights 0, 0.70, 0.85, 0.90, 0.95, and 1. The jumps occur at $x = 0, 1, 2, 3, 4$ with sizes 0.70, 0.15, 0.05, 0.05, 0.05. At each jump the left end of the upper tread carries a filled dot and the right end of the lower tread an open circle, since the CDF is right-continuous.

$$\boxed{F(x) = \begin{cases} 0, & x < 0 \\ 0.70, & 0 \le x < 1 \\ 0.85, & 1 \le x < 2 \\ 0.90, & 2 \le x < 3 \\ 0.95, & 3 \le x < 4 \\ 1, & x \ge 4 \end{cases}}$$
