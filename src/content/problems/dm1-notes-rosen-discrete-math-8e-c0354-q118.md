---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q118"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 33
question_label: "33"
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

Show that we can prove that $P(n, k)$ is true for all pairs of positive integers $n$ and $k$ if we show

a) $P(1, 1)$ is true and $P(n, k) \to [P(n+1, k) \land P(n, k+1)]$ is true for all positive integers $n$ and $k$.

b) $P(1, k)$ is true for all positive integers $k$, and $P(n, k) \to P(n+1, k)$ is true for all positive integers $n$ and $k$.

c) $P(n, 1)$ is true for all positive integers $n$, and $P(n, k) \to P(n, k+1)$ is true for all positive integers $n$ and $k$.

## Hint

For (a) induct on $n+k$. For (b) induct on $n$ with $k$ arbitrary. For (c) induct on $k$ with $n$ arbitrary.

## Solution

**a)** Prove $P(n,k)$ by induction on $s = n+k$. For $s = 2$, $P(1,1)$ holds. Given $P(n,k)$ with $n+k = s$, the implication gives $P(n+1,k)$ and $P(n,k+1)$, both with sum $s+1$. Every pair with sum $s+1$ arises this way, so by induction $P(n,k)$ holds for all pairs.

**b)** Fix $k$. Prove $P(n,k)$ for all $n$ by induction on $n$: the basis is $P(1,k)$, and the step is $P(n,k) \to P(n+1,k)$. Since $k$ was arbitrary, all pairs satisfy $P$.

**c)** Fix $n$. Prove $P(n,k)$ for all $k$ by induction on $k$: the basis is $P(n,1)$, the step is $P(n,k) \to P(n,k+1)$. Since $n$ was arbitrary, all pairs satisfy $P$.
