---
id: "dm1-notes-mcs-mit-c0145-q07"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 7
question_label: "5.7"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 164-165)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.7.** We've proved in two different ways that

$$1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}$$

But now we're going to prove a contradictory theorem!

**False Theorem.** For all $n \ge 0$,

$$2 + 3 + 4 + \cdots + n = \frac{n(n+1)}{2}$$

**Proof.** We use induction. Let $P(n)$ be the proposition that $2 + 3 + 4 + \cdots + n = \frac{n(n+1)}{2}$.

*Base case:* $P(0)$ is true, since both sides of the equation are equal to zero. (Recall that a sum with no terms is zero.)

*Inductive step:* Now we must show that $P(n)$ implies $P(n+1)$ for all $n \ge 0$. So suppose that $P(n)$ is true, that is, $2 + 3 + 4 + \cdots + n = \frac{n(n+1)}{2}$. Then we can reason as follows:

$$2 + 3 + 4 + \cdots + n + (n+1) = [2 + 3 + 4 + \cdots + n] + (n+1) = \frac{n(n+1)}{2} + (n+1) = \frac{(n+1)(n+2)}{2}.$$

Above, we group some terms, use the assumption $P(n)$, and then simplify. This shows that $P(n)$ implies $P(n+1)$. By the principle of induction, $P(n)$ is true for all $n \in \mathbb{N}$. $\square$

Where exactly is the error in this proof?

## Hint

Check the link between $P(0)$ and $P(1)$ in the inductive step.

## Solution

The error is in the first equality of the inductive step, at $n = 0$. The expression $2 + 3 + \cdots + n + (n+1)$ is the sum from $2$ to $n+1$. When $n = 0$ that sum is empty, so it equals $0$. But the right side $[2 + 3 + \cdots + n] + (n+1)$ equals $0 + 1 = 1$. The term $n+1 = 1$ is not actually one of the terms of the sum, which starts at $2$.

Equivalently, $P(0)$ is true but $P(1)$ is false: the left side is the empty sum $0$ while the right side is $\frac{1 \cdot 2}{2} = 1$. The induction fails exactly at the implication $P(0) \implies P(1)$, so nothing beyond $P(0)$ can be concluded.
