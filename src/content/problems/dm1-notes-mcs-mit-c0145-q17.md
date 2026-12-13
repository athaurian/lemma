---
id: "dm1-notes-mcs-mit-c0145-q17"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 17
question_label: "5.17"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "propositional-logic"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q17.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 170-171)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.17.** We examine a series of propositional formulas $F_1, F_2, \ldots, F_n, \ldots$ containing propositional variables $P_1, P_2, \ldots, P_n, \ldots$ constructed as follows

$$F_1(P_1) := P_1$$

$$F_2(P_1, P_2) := P_1 \implies P_2$$

$$F_3(P_1, P_2, P_3) := (P_1 \implies P_2) \implies P_3$$

$$F_4(P_1, P_2, P_3, P_4) := ((P_1 \implies P_2) \implies P_3) \implies P_4$$

$$F_5(P_1, P_2, P_3, P_4, P_5) := (((P_1 \implies P_2) \implies P_3) \implies P_4) \implies P_5$$

$$\vdots$$

Let $T_n$ be the number of different true/false settings of the variables $P_1, P_2, \ldots, P_n$ for which the statement $F_n(P_1, P_2, \ldots, P_n)$ is true. For example, $T_2 = 3$ since $F_2(P_1, P_2)$ is true for 3 different settings of the variables $P_1$ and $P_2$:

| $P_1$ | $P_2$ | $F_2(P_1, P_2)$ |
| --- | --- | --- |
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |

(a) Explain why

$$T_{n+1} = 2^{n+1} - T_n. \qquad (5.18)$$

(b) Use induction to prove that

$$T_n = \frac{2^{n+1} + (-1)^n}{3} \qquad (*)$$

for $n \ge 1$.

## Hint

For (a) condition on the value of $P_{n+1}$: when $F_n$ is false, $F_{n+1}$ is true for both values, and when $F_n$ is true it is true for exactly one value.

## Solution

(a) The formula $F_{n+1}$ is $F_n \implies P_{n+1}$. Fix a setting of $P_1, \ldots, P_n$ and count the two possible values of $P_{n+1}$:

- If $F_n$ is true, then $F_{n+1} = P_{n+1}$ is true for exactly one value of $P_{n+1}$.
- If $F_n$ is false, then $F_{n+1}$ is true for both values of $P_{n+1}$.

Over the $2^n$ settings of $P_1, \ldots, P_n$, exactly $T_n$ have $F_n$ true and $2^n - T_n$ have $F_n$ false. Hence the number of settings of $P_1, \ldots, P_{n+1}$ making $F_{n+1}$ true is

$$T_n + 2(2^n - T_n) = 2^{n+1} - T_n.$$

(b) Proof by induction. The induction hypothesis $P(n)$ is the formula $(*)$.

**Base case** ($n = 1$). $F_1 = P_1$ is true for one setting, so $T_1 = 1$, and $\frac{2^2 + (-1)^1}{3} = \frac{3}{3} = 1$.

**Inductive step.** Assume $T_n = \frac{2^{n+1} + (-1)^n}{3}$. By (5.18),

$$T_{n+1} = 2^{n+1} - T_n = 2^{n+1} - \frac{2^{n+1} + (-1)^n}{3} = \frac{3 \cdot 2^{n+1} - 2^{n+1} - (-1)^n}{3} = \frac{2 \cdot 2^{n+1} + (-1)^{n+1}}{3} = \frac{2^{n+2} + (-1)^{n+1}}{3},$$

which is $(*)$ for $n+1$.

By induction $(*)$ holds for all $n \ge 1$. $\square$
