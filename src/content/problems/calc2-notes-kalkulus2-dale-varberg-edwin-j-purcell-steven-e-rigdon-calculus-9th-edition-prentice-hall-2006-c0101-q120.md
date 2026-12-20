---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q120
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.1"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps21
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q120.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 107 / book p. 98)"
has_diagram: false
---

## Problem

Suppose that the revenue $R(n)$ in dollars from producing $n$ computers is given by $R(n) = 0.4n - 0.001n^2$. Find the instantaneous rates of change of revenue when $n = 10$ and $n = 100$. (The instantaneous rate of change of revenue with respect to the amount of product produced is called the *marginal revenue*.)

## Hint

Compute the limit of the difference quotient of $R(n)$ at a general $n$, then evaluate it at the two values.

## Solution

The instantaneous rate of change of revenue is
$$\lim_{h \to 0} \frac{R(n + h) - R(n)}{h} = \lim_{h \to 0} (0.4 - 0.002n - 0.001h) = 0.4 - 0.002n$$
dollars per computer.

At $n = 10$ the marginal revenue is $0.4 - 0.02 = 0.38$ dollars per computer.
At $n = 100$ it is $0.4 - 0.2 = 0.20$ dollars per computer.
