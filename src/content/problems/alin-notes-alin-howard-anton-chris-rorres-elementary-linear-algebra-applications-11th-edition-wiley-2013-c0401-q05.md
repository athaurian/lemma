---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex64"
question_number: 30
question_label: "30"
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

30. Prove: If $A$ has linearly independent column vectors, and if $A\mathbf{x} = \mathbf{b}$ is consistent, then the least squares solution of $A\mathbf{x} = \mathbf{b}$ and the exact solution of $A\mathbf{x} = \mathbf{b}$ are the same.

## Hint

Least squares solutions solve the normal equations $A^TA\mathbf{x} = A^T\mathbf{b}$. Compare with what an exact solution satisfies, and use the invertibility of $A^TA$.

## Solution

Let $\mathbf{x}$ be an exact solution, so $A\mathbf{x} = \mathbf{b}$. Multiplying by $A^T$ gives $A^TA\mathbf{x} = A^T\mathbf{b}$, which means $\mathbf{x}$ is a least squares solution.

Since the columns of $A$ are linearly independent, $A^TA$ is invertible by Theorem 6.4.3. Hence the normal equations have exactly one solution, namely $\mathbf{x} = (A^TA)^{-1}A^T\mathbf{b}$. The exact solution is also unique, because $A\mathbf{x}_1 = A\mathbf{x}_2 = \mathbf{b}$ gives $A(\mathbf{x}_1 - \mathbf{x}_2) = 0$ and independence forces $\mathbf{x}_1 = \mathbf{x}_2$. Thus the two solutions coincide.
