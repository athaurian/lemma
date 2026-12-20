---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q51.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

A box containing pennies, nickels, and dimes has 13 coins with a total value of 83 cents. How many coins of each type are in the box? Is the economy productive?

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

The box holds $3$ pennies, $4$ nickels and $6$ dimes, and the solution is unique. All three counts are positive, so each coin type is present.
