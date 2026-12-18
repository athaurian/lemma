---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q087"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 2
question_label: "2"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use strong induction to show that all dominoes fall in an infinite arrangement of dominoes if you know that the first three dominoes fall, and that when a domino falls, the domino three farther down in the arrangement also falls.

## Hint

Let $P(n)$ be the statement that domino $n$ falls. Basis $P(1), P(2), P(3)$. In the step $k+1 = (k-2) + 3$.

## Solution

Let $P(n)$ be the statement that domino $n$ falls.

**Basis step.** $P(1)$, $P(2)$, $P(3)$ are given.

**Inductive step.** Let $k \ge 3$ and assume $P(j)$ for all $1 \le j \le k$. Since $1 \le k-2 \le k$, domino $k-2$ falls, and by the hypothesis the domino three farther down, number $k+1$, also falls. So $P(k+1)$ holds.

**Conclusion.** By strong induction, every domino falls.
