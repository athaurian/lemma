---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q110"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 25
question_label: "25"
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

Suppose that $P(n)$ is a propositional function. Determine for which positive integers $n$ the statement $P(n)$ must be true, and justify your answer, if

a) $P(1)$ is true; for all positive integers $n$, if $P(n)$ is true, then $P(n+2)$ is true.

b) $P(1)$ and $P(2)$ are true; for all positive integers $n$, if $P(n)$ and $P(n+1)$ are true, then $P(n+2)$ is true.

c) $P(1)$ is true; for all positive integers $n$, if $P(n)$ is true, then $P(2n)$ is true.

d) $P(1)$ is true; for all positive integers $n$, if $P(n)$ is true, then $P(n+1)$ is true.

## Hint

Propagate the given truths: a) only odd $n$, b) all $n$, c) the powers of $2$, d) all $n$.

## Solution

**a)** $P(n)$ must be true for every odd positive integer $n$: $P(1)$ and $P(n) \to P(n+2)$ give $P(3), P(5), \ldots$ by induction. Nothing forces $P$ at even arguments.

**b)** $P(n)$ must be true for every positive integer $n$: $P(1), P(2)$ and $P(n) \land P(n+1) \to P(n+2)$ give all $n$ by strong induction.

**c)** $P(n)$ must be true for $n = \boxed{2^k}$, $k \ge 0$: $P(1)$ and repeated doubling. Nothing forces other values.

**d)** $P(n)$ must be true for every positive integer $n$ by ordinary induction.
