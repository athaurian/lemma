---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q086"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 1
question_label: "1"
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

Use strong induction to show that if you can run one mile or two miles, and if you can always run two more miles once you have run a specified number of miles, then you can run any number of miles.

## Hint

Let $P(n)$ be the statement that you can run $n$ miles and use strong induction with basis $P(1)$ and $P(2)$. In the step, $k+1 = (k-1) + 2$.

## Solution

Let $P(n)$ be the statement that you can run $n$ miles.

**Basis step.** $P(1)$ and $P(2)$ are given.

**Inductive step.** Let $k \ge 2$ and assume $P(j)$ for all $1 \le j \le k$. Since $1 \le k-1 \le k$, $P(k-1)$ holds, that is, you can run $k-1$ miles. By the hypothesis you can then run two more miles, that is, $k+1$ miles. So $P(k+1)$ holds.

**Conclusion.** By strong induction, $P(n)$ is true for every positive integer $n$.
