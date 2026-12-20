---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 23
question_label: "23"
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

Let $A\mathbf{x}=\mathbf{b}$ be any consistent system of linear equations, and let $\mathbf{x}_1$ be a fixed solution. Prove that every solution to the system can be written in the form $\mathbf{x}=\mathbf{x}_1+\mathbf{x}_0$, where $\mathbf{x}_0$ is a solution to $A\mathbf{x}=0$. Prove also that every matrix of this form is a solution.

## Hint

Subtract $\mathbf{x}_1$ from an arbitrary solution and check that the difference lies in the null space of $A$.

## Solution

First, let $\mathbf{x}$ be any solution of $A\mathbf{x}=\mathbf{b}$ and set $\mathbf{x}_0=\mathbf{x}-\mathbf{x}_1$. Then
$$A\mathbf{x}_0=A(\mathbf{x}-\mathbf{x}_1)=A\mathbf{x}-A\mathbf{x}_1=\mathbf{b}-\mathbf{b}=0,$$
so $\mathbf{x}_0$ solves $A\mathbf{x}=0$ and $\mathbf{x}=\mathbf{x}_1+\mathbf{x}_0$.

Conversely, if $\mathbf{x}_0$ satisfies $A\mathbf{x}_0=0$, then
$$A(\mathbf{x}_1+\mathbf{x}_0)=A\mathbf{x}_1+A\mathbf{x}_0=\mathbf{b}+0=\mathbf{b},$$
so $\mathbf{x}_1+\mathbf{x}_0$ is a solution.
