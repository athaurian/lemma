---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q116"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 31
question_label: "31*"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 3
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

Show that strong induction is a valid method of proof by showing that it follows from the well-ordering property.

## Hint

Suppose a strong induction proof's conclusion fails somewhere. Take the least counterexample $m$ by well-ordering. Then $m \neq 1$ and all smaller values satisfy $P$, so the inductive step gives $P(m)$, a contradiction.

## Solution

Suppose that $P(1)$ is true and that for every positive integer $k$, $[P(1) \land \cdots \land P(k)] \to P(k+1)$ is true. Show $P(n)$ for all $n$.

Assume not. Let $S = \{n \in \mathbb{Z}^+ : P(n) \text{ is false}\}$. By assumption $S$ is nonempty, so by the well-ordering property it has a least element $m$. Since $P(1)$ is true, $m \ge 2$. For every $j$ with $1 \le j < m$ we have $j \notin S$ by minimality, so $P(1) \land \cdots \land P(m-1)$ holds. The inductive step with $k = m - 1$ then gives $P(m)$, contradicting $m \in S$. Hence $S$ is empty, that is, $P(n)$ is true for all positive integers $n$. Therefore strong induction is valid assuming the well-ordering property.
