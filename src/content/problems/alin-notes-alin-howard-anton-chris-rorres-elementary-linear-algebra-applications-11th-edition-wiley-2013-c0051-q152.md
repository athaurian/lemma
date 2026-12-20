---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 21
question_label: "21"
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

Let $A\mathbf{x}=0$ be a homogeneous system of $n$ linear equations in $n$ unknowns that has only the trivial solution. Prove that if $k$ is any positive integer, then the system $A^k\mathbf{x}=0$ also has only the trivial solution.

## Hint

A square matrix whose homogeneous system has only the trivial solution is invertible.

## Solution

Since $A\mathbf{x}=0$ has only the trivial solution, $A$ is invertible (Theorem 1.5.3). Then $A^k$ is invertible, being a product of invertible matrices, with inverse $(A^k)^{-1}=(A^{-1})^k$. Hence $A^k\mathbf{x}=0$ implies
$$\mathbf{x}=(A^k)^{-1}0=0,$$
so the system $A^k\mathbf{x}=0$ has only the trivial solution.
