---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 413 / book p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

4. Let $A\mathbf{x} = \mathbf{0}$ be a system of $m$ equations in $n$ unknowns. Show that
$$\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}$$
is a solution of this system if and only if the vector $\mathbf{x} = (x_1, x_2, \dots, x_n)$ is orthogonal to every row vector of $A$ with respect to the Euclidean inner product on $R^n$.

## Hint

The $i$-th entry of $A\mathbf{x}$ is the dot product of the $i$-th row of $A$ with $\mathbf{x}$.

## Solution

Let $\mathbf{r}_1, \dots, \mathbf{r}_m$ be the rows of $A$. The $i$-th entry of $A\mathbf{x}$ is $\mathbf{r}_i \cdot \mathbf{x}$. Hence $A\mathbf{x} = \mathbf{0}$ exactly when $\mathbf{r}_i \cdot \mathbf{x} = 0$ for every $i$, that is, exactly when $\mathbf{x}$ is orthogonal to every row vector of $A$.
