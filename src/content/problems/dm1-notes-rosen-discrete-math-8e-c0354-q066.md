---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q066"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 66
question_label: "66*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the well-ordering property to show that the following form of mathematical induction is a valid method to prove that $P(n)$ is true for all positive integers $n$.

**Basis Step:** $P(1)$ and $P(2)$ are true.

**Inductive Step:** For each positive integer $k$, if $P(k)$ and $P(k+1)$ are both true, then $P(k+2)$ is true.

## Hint

Assume some $P(n)$ is false, take the least counterexample $m$ via well-ordering, and note $m \ge 3$ so $m-2$ and $m-1$ are smaller and satisfy $P$.

## Solution

Suppose, for contradiction, that $P(n)$ is false for some positive integer $n$. Let $S = \{n \in \mathbb{Z}^+ : P(n) \text{ is false}\}$. By the well-ordering property $S$ has a least element $m$.

By the basis step, $P(1)$ and $P(2)$ are true, so $m \notin \{1,2\}$, hence $m \ge 3$. Then $m-1$ and $m-2$ are positive integers smaller than $m$, so they are not in $S$, that is, $P(m-1)$ and $P(m-2)$ are true. By the inductive step with $k = m-2$, $P(m)$ is true, contradicting $m \in S$. Hence $S$ is empty and $P(n)$ is true for all positive integers $n$.
