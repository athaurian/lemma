---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q111"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $P(n)$ is a propositional function. Determine for which nonnegative integers $n$ the statement $P(n)$ must be true if

a) $P(0)$ is true; for all nonnegative integers $n$, if $P(n)$ is true, then $P(n+2)$ is true.

b) $P(0)$ is true; for all nonnegative integers $n$, if $P(n)$ is true, then $P(n+3)$ is true.

c) $P(0)$ and $P(1)$ are true; for all nonnegative integers $n$, if $P(n)$ and $P(n+1)$ are true, then $P(n+2)$ is true.

d) $P(0)$ is true; for all nonnegative integers $n$, if $P(n)$ is true, then $P(n+2)$ and $P(n+3)$ are true.

## Hint

Propagate: a) even $n$, b) multiples of $3$, c) all $n$, d) from $0$ you get $2, 3$, then $4, 5, 6$, and so on, so every $n$ except $1$.

## Solution

**a)** $P(n)$ must be true for every even $n$: $P(0)$ and $P(n) \to P(n+2)$.

**b)** $P(n)$ must be true for every multiple of $3$: $P(0)$ and $P(n) \to P(n+3)$.

**c)** $P(n)$ must be true for every nonnegative integer $n$: $P(0), P(1)$ and $P(n) \land P(n+1) \to P(n+2)$ give all $n$ by strong induction.

**d)** $P(n)$ must be true for every $n \neq 1$. From $P(0)$: $P(2)$ and $P(3)$. From $P(2)$: $P(4), P(5)$. From $P(3)$: $P(5), P(6)$. Inductively, if $P(j)$ holds for all $2 \le j \le k$ with $k \ge 3$, then $P(k+1)$ follows from $P(k-1) \to P(k+1)$. Hence all $n \ge 2$ and also $0$ satisfy $P$. Nothing forces $P(1)$.
