---
id: "dm1-notes-mcs-mit-c0145-q23"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 23
question_label: "5.23"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q23.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 175-176)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.23.** Alice wants to prove by induction that a predicate $P$ holds for certain nonnegative integers. She has proven that for all nonnegative integers $n = 0, 1, \ldots$

$$P(n) \implies P(n+3).$$

(a) Suppose Alice also proves that $P(5)$ holds. Which of the following propositions can she infer?

1. $P(n)$ holds for all $n \ge 5$
2. $P(3n)$ holds for all $n \ge 5$
3. $P(n)$ holds for $n = 8, 11, 14, \ldots$
4. $P(n)$ does not hold for $n < 5$
5. $\forall n: P(3n+5)$
6. $\forall n > 2: P(3n-1)$
7. $P(0) \implies \forall n: P(3n+2)$
8. $P(0) \implies \forall n: P(3n)$

(b) Which of the following could Alice prove in order to conclude that $P(n)$ holds for all $n \ge 5$?

1. $P(0)$
2. $P(5)$
3. $P(5)$ and $P(6)$
4. $P(0)$, $P(1)$ and $P(2)$
5. $P(5)$, $P(6)$ and $P(7)$
6. $P(2)$, $P(4)$ and $P(5)$
7. $P(2)$, $P(4)$ and $P(6)$
8. $P(3)$, $P(5)$ and $P(7)$

## Hint

The implication only propagates truth upward by steps of three, so a known $P(a)$ establishes $P$ exactly on the numbers $a + 3t$. For (b) the known values must cover all three residues modulo $3$ at or above $5$.

## Solution

(a) From $P(5)$ we get $P(5 + 3t)$ for every $t \ge 0$, that is, all numbers $n \ge 5$ with $n \equiv 2 \pmod{3}$.

- 1: cannot infer, since $6 \equiv 0$ is not covered.
- 2: cannot infer, since $15 = 3 \cdot 5$ is not covered.
- 3: can infer, these are exactly $5 + 3t$.
- 4: cannot infer, the implication says nothing about smaller numbers.
- 5: can infer, $3n + 5 = 5 + 3n$.
- 6: can infer, for $n > 2$ we have $3n - 1 \ge 8$ and $3n - 1 \equiv 2 \pmod{3}$, so $3n - 1 = 5 + 3(3n - 2)$.
- 7: cannot infer, $P(0)$ gives only multiples of $3$, so $P(2)$ is not established.
- 8: can infer, $P(0)$ gives $P(3t)$ for every $t \ge 0$.

So she can infer 3, 5, 6 and 8.

(b) The proved values must cover all three residues modulo $3$ among numbers that reach every $n \ge 5$ by steps of three.

- 1: covers only $0 \pmod{3}$.
- 2: covers only $2 \pmod{3}$.
- 3: covers $2$ and $0 \pmod{3}$, but not $1$.
- 4: covers all residues, $0 \pmod{3}$ from $P(0)$, $1 \pmod{3}$ from $P(1)$, $2 \pmod{3}$ from $P(2)$, and every residue class meets $n \ge 5$.
- 5: covers all residues directly at $5, 6, 7$.
- 6: covers $2, 1, 2 \pmod{3}$, missing $0$.
- 7: covers $2, 1, 0 \pmod{3}$.
- 8: covers $0, 2, 1 \pmod{3}$.

So she could prove 4, 5, 7 or 8.
