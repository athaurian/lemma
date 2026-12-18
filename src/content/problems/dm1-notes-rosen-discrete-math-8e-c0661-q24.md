---
id: "dm1-notes-rosen-discrete-math-8e-c0661-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0661"
question_number: 24
question_label: "Exercise 24"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
proposed_topics:
  - "equivalence-relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0661-q24.py"
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (PDF p. 670 / book p. 647)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Determine whether the relations represented by these zero–one matrices are equivalence relations.

a) $\begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$

b) $\begin{pmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{pmatrix}$

c) $\begin{pmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}$

## Hint

For a zero–one matrix $M$, the relation is reflexive when every diagonal entry is 1, symmetric when $M = M^{T}$, and transitive when a nonzero entry of $M^2$ is nonzero in $M$ as well.

## Solution

a) Not an equivalence relation. The diagonal is all 1s, so it is reflexive, but entry $(1, 2)$ is 1 while entry $(2, 1)$ is 0, so it is not symmetric. It is also not transitive, because $(M^2)_{21} \neq 0$ while $M_{21} = 0$.

b) Equivalence relation. The matrix is symmetric, has all diagonal entries equal to 1, and $M^2$ has nonzero entries only where $M$ does. Its classes are $\{1, 3\}$ and $\{2, 4\}$.

c) Equivalence relation. The matrix is symmetric and reflexive, and it is closed under squaring. Its classes are $\{1, 2, 3\}$ and $\{4\}$.
