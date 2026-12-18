---
id: dm1-notes-rosen-discrete-math-8e-c0354-q089
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises
paper_slug: dm1-rosen-8e-c0354-s52
question_number: 4
question_label: '4'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 363)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q088
---

## Problem

Let $P(n)$ be the statement that a postage of $n$ cents can be formed using just 4-cent stamps and 7-cent stamps. The parts of this exercise outline a strong induction proof that $P(n)$ is true for all integers $n \ge 18$.

a) Show that the statements $P(18)$, $P(19)$, $P(20)$, and $P(21)$ are true, completing the basis step of a proof by strong induction that $P(n)$ is true for all integers $n \ge 18$.

b) What is the inductive hypothesis of a proof by strong induction that $P(n)$ is true for all integers $n \ge 18$?

c) What do you need to prove in the inductive step of a proof that $P(n)$ is true for all integers $n \ge 18$?

d) Complete the inductive step for $k \ge 21$.

e) Explain why these steps show that $P(n)$ is true for all integers $n \ge 18$.

## Hint

In (d) use $k+1 = (k-3) + 4$ and note $k-3 \ge 18$ for $k \ge 21$.

## Solution

**a)** $18 = 7+7+4$, $19 = 4+4+4+7$, $20 = 4 \cdot 5$, $21 = 7 \cdot 3$, so $P(18)$, $P(19)$, $P(20)$, $P(21)$ are true.

**b)** The inductive hypothesis is: assume $P(j)$ is true for every integer $j$ with $18 \le j \le k$, where $k \ge 21$.

**c)** One must show $P(k+1)$: that $k+1$ cents of postage can be formed from 4-cent and 7-cent stamps.

**d)** Since $k \ge 21$, we have $18 \le k-3 \le k$, so by the inductive hypothesis $k-3$ cents can be formed. Adding one 4-cent stamp forms $(k-3) + 4 = k+1$ cents. Hence $P(k+1)$ holds.

**e)** The basis step covers $18$ through $21$, and the inductive step propagates the truth from $\{18, \ldots, k\}$ to $k+1$. By strong induction, $P(n)$ is true for every $n \ge 18$.
