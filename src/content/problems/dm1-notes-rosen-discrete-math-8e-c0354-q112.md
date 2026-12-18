---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q112"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 27
question_label: "27"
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

Show that if the statement $P(n)$ is true for infinitely many positive integers $n$ and $P(n+1) \to P(n)$ is true for all positive integers $n$, then $P(n)$ is true for all positive integers $n$.

## Hint

Given $m$, pick $N \ge m$ with $P(N)$ true, then step downward using the contrapositive $\neg P(n) \to \neg P(n+1)$.

## Solution

Let $m$ be an arbitrary positive integer. Since $P(n)$ holds for infinitely many $n$, there is $N \ge m$ with $P(N)$ true. The implication $P(n+1) \to P(n)$ is equivalent to its contrapositive $\neg P(n) \to \neg P(n+1)$. If $P(m)$ were false, applying the contrapositive $N - m$ times would give $P(N)$ false, a contradiction. Hence $P(m)$ is true, and since $m$ was arbitrary, $P(n)$ holds for every positive integer $n$.
