---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 401 / book p. 387)"
rubric_files: []
has_diagram: false
---

## Problem

31. Prove: If $A$ has linearly independent column vectors, and if $\mathbf{b}$ is orthogonal to the column space of $A$, then the least squares solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = \mathbf{0}$.

## Hint

Least squares solutions solve $A^TA\mathbf{x} = A^T\mathbf{b}$. Show that $A^T\mathbf{b} = \mathbf{0}$ and that $A^TA$ is invertible.

## Solution

Because $\mathbf{b}$ is orthogonal to every column of $A$, each column $c_j$ of $A$ satisfies $c_j^T\mathbf{b} = 0$. These are exactly the entries of $A^T\mathbf{b}$, so $A^T\mathbf{b} = \mathbf{0}$.

The least squares solutions are the solutions of the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$, that is, $A^TA\mathbf{x} = \mathbf{0}$. Since the columns of $A$ are linearly independent, $A^TA$ is invertible by Theorem 6.4.3, hence $\mathbf{x} = (A^TA)^{-1}\mathbf{0} = \mathbf{0}$ is the unique least squares solution.
