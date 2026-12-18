---
id: dm1-notes-rosen-discrete-math-8e-c0354-q088
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises
paper_slug: dm1-rosen-8e-c0354-s52
question_number: 3
question_label: '3'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
source_files:
- Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 362)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0354-q089
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0354-q089
---

## Problem

Let $P(n)$ be the statement that a postage of $n$ cents can be formed using just 3-cent stamps and 5-cent stamps. The parts of this exercise outline a strong induction proof that $P(n)$ is true for all integers $n \ge 8$.

a) Show that the statements $P(8)$, $P(9)$, and $P(10)$ are true, completing the basis step of a proof by strong induction that $P(n)$ is true for all integers $n \ge 8$.

b) What is the inductive hypothesis of a proof by strong induction that $P(n)$ is true for all integers $n \ge 8$?

c) What do you need to prove in the inductive step of a proof that $P(n)$ is true for all integers $n \ge 8$?

d) Complete the inductive step for $k \ge 10$.

e) Explain why these steps show that $P(n)$ is true whenever $n \ge 8$.

## Hint

In (d) use $k+1 = (k-2) + 3$ and note $k-2 \ge 8$ for $k \ge 10$.

## Solution

**a)** $8 = 3+5$, $9 = 3+3+3$, $10 = 5+5$, so $P(8)$, $P(9)$, $P(10)$ are true.

**b)** The inductive hypothesis is: assume $P(j)$ is true for every integer $j$ with $8 \le j \le k$, where $k \ge 10$.

**c)** One must show that $P(k+1)$ is true, that is, that $k+1$ cents of postage can be formed from 3-cent and 5-cent stamps.

**d)** Since $k \ge 10$, we have $8 \le k-2 \le k$, so by the inductive hypothesis $k-2$ cents can be formed. Adding one 3-cent stamp forms $(k-2) + 3 = k+1$ cents. So $P(k+1)$ holds.

**e)** The basis step covers $8, 9, 10$, and the inductive step shows that if all cases from $8$ through $k$ hold then $k+1$ holds. By strong induction $P(n)$ is true for every $n \ge 8$.
