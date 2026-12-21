---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q145.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 130)"
rubric_files: []
has_diagram: false
---

## Problem

A box containing pennies, nickels, and dimes has 13 coins with a total value of 83 cents. How many coins of each type are in the box?

## Hint

Count coins and count value in cents, then eliminate one variable. The remaining equation is a small Diophantine problem.

## Solution

Let $p$, $n$ and $d$ be the numbers of pennies, nickels and dimes. Counting coins and counting value in cents gives
$$\begin{aligned} p + n + d &= 13 \\ p + 5n + 10d &= 83 \end{aligned}$$

Subtracting the first equation from the second gives
$$4n + 9d = 70.$$

Modulo $4$ this reads $d \equiv 2 \pmod 4$. Since $9d \le 70$, we have $d \le 7$, so $d = 2$ or $d = 6$.

- If $d = 2$, then $4n = 52$, so $n = 13$ and $p = -2$, which is impossible.
- If $d = 6$, then $4n = 16$, so $n = 4$ and $p = 3$.

The box holds $3$ pennies, $4$ nickels and $6$ dimes, and the solution is unique.
