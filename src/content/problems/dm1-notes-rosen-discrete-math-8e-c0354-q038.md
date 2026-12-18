---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q038"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $A_1, A_2, \ldots, A_n$ and $B_1, B_2, \ldots, B_n$ are sets such that $A_j \subseteq B_j$ for $j = 1, 2, \ldots, n$, then
$$
\bigcup_{j=1}^{n} A_j \subseteq \bigcup_{j=1}^{n} B_j.

$$
## Hint

Basis $n = 1$. In the inductive step take $x$ in the union for $k+1$ sets and split the cases $x \in \bigcup_{j=1}^{k} A_j$ or $x \in A_{k+1}$.

## Solution

Let $P(n)$ be the statement that if $A_j \subseteq B_j$ for $j = 1, \ldots, n$, then $\bigcup_{j=1}^{n} A_j \subseteq \bigcup_{j=1}^{n} B_j$.

**Basis step ($n = 1$).** If $A_1 \subseteq B_1$, then trivially $\bigcup_{j=1}^{1} A_j = A_1 \subseteq B_1 = \bigcup_{j=1}^{1} B_j$.

**Inductive step.** Assume $P(k)$ and suppose $A_j \subseteq B_j$ for $j = 1, \ldots, k+1$. Let $x \in \bigcup_{j=1}^{k+1} A_j$. If $x \in A_{k+1}$, then $x \in B_{k+1} \subseteq \bigcup_{j=1}^{k+1} B_j$. Otherwise $x \in \bigcup_{j=1}^{k} A_j$, and by the inductive hypothesis $x \in \bigcup_{j=1}^{k} B_j \subseteq \bigcup_{j=1}^{k+1} B_j$. This proves $P(k+1)$.

**Conclusion.** By mathematical induction, the inclusion holds for every positive integer $n$.
