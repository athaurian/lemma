---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 25
question_label: "TF"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 81 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

In parts (a)-(g) determine whether the statement is true or false, and justify your answer.

(a) It is impossible for a system of linear equations to have exactly two solutions.

(b) If $A$ is a square matrix, and if the linear system $A\mathbf{x}=\mathbf{b}$ has a unique solution, then the linear system $A\mathbf{x}=\mathbf{c}$ also must have a unique solution.

(c) If $A$ and $B$ are $n\times n$ matrices such that $AB=I_n$, then $BA=I_n$.

(d) If $A$ and $B$ are row equivalent matrices, then the linear systems $A\mathbf{x}=0$ and $B\mathbf{x}=0$ have the same solution set.

(e) Let $A$ be an $n\times n$ matrix and $S$ an $n\times n$ invertible matrix. If $\mathbf{x}$ is a solution to the linear system $(S^{-1}AS)\mathbf{x}=\mathbf{b}$, then $S\mathbf{x}$ is a solution to the linear system $A\mathbf{y}=S\mathbf{b}$.

(f) Let $A$ be an $n\times n$ matrix. The linear system $A\mathbf{x}=4\mathbf{x}$ has a unique solution if and only if $A-4I$ is an invertible matrix.

(g) Let $A$ and $B$ be $n\times n$ matrices. If $A$ or $B$ (or both) are not invertible, then neither is $AB$.

## Hint

For the true statements argue from earlier theorems, for the false ones give a counterexample.

## Solution

(a) True. A linear system has zero, one, or infinitely many solutions (Theorem 1.6.1).

(b) True. A unique solution for one $\mathbf{b}$ forces $A$ to be invertible, so $A\mathbf{x}=\mathbf{c}$ has the unique solution $A^{-1}\mathbf{c}$ for every $\mathbf{c}$.

(c) True. $A B=I_n$ with $A,B$ square implies $B=A^{-1}$ (Theorem 1.6.3), hence $BA=I_n$.

(d) True. Row operations preserve the solution set, so a common reduced row echelon form gives a common solution set.

(e) True. Multiplying $(S^{-1}AS)\mathbf{x}=\mathbf{b}$ on the left by $S$ gives $AS\mathbf{x}=S\mathbf{b}$, so $\mathbf{y}=S\mathbf{x}$ solves $A\mathbf{y}=S\mathbf{b}$.

(f) True. $A\mathbf{x}=4\mathbf{x}$ is equivalent to $(A-4I)\mathbf{x}=0$, which has only the trivial solution exactly when $A-4I$ is invertible.

(g) True. If $AB$ were invertible, then both $A$ and $B$ would be invertible (Theorem 1.6.5), a contradiction.
