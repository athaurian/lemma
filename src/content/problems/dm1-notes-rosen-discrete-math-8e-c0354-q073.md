---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q073"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 73
question_label: "73*"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
  - "proof-methods"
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

Show that if $I_1, I_2, \ldots, I_n$ is a collection of open intervals on the real number line, $n \ge 2$, and every pair of these intervals has a nonempty intersection, that is, $I_i \cap I_j \neq \emptyset$ whenever $1 \le i \le n$ and $1 \le j \le n$, then the intersection of all these sets is nonempty, that is, $I_1 \cap I_2 \cap \cdots \cap I_n \neq \emptyset$. (Recall that an open interval is the set of real numbers $x$ with $a < x < b$, where $a$ and $b$ are real numbers with $a < b$.)

## Hint

Write $I_j = (a_j, b_j)$ and prove by induction that $\bigcap_{j=1}^{k} I_j = (A_k, B_k)$ with $A_k = \max a_j$ and $B_k = \min b_j$, then use the pairwise hypothesis to compare a new interval with $(A_k, B_k)$.

## Solution

First note that the intersection of finitely many open intervals $(a_j, b_j)$ is the open interval $(\max_j a_j, \min_j b_j)$ (possibly empty), and the pairwise-intersection hypothesis says $a_i < b_j$ for all $i, j$.

Let $P(n)$ be the statement for $n$ intervals.

**Basis step ($n = 2$).** $I_1 \cap I_2 \neq \emptyset$ is the hypothesis.

**Inductive step.** Assume $P(k)$: $J = \bigcap_{j=1}^{k} I_j = (A, B)$ is nonempty, where $A = \max_{j \le k} a_j$ and $B = \min_{j \le k} b_j$. Let $I_{k+1} = (a, b)$. Since $I_{k+1}$ meets each $I_j$ pairwise, $a < b_j$ for all $j \le k$, hence $a < B$, and $a_j < b$ for all $j$, hence $A < b$. Also $A < B$ by the inductive hypothesis and $a < b$. Therefore
$$\max(A, a) < \min(B, b),$$
so $\bigcap_{j=1}^{k+1} I_j = (\max(A,a), \min(B,b))$ is nonempty. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, the intersection of all $n$ intervals is nonempty.
