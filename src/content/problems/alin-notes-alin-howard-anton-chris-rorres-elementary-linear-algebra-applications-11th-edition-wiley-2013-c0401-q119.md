---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 431 / book p. 417)"
rubric_files: []
has_diagram: false
---

## Problem

29. Prove that if $A$ is a symmetric orthogonal matrix, then $1$ and $-1$ are the only possible eigenvalues.

## Hint

Orthogonal matrices have eigenvalues of absolute value 1, and symmetric matrices have real eigenvalues.

## Solution

Since $A$ is orthogonal, $\|A\mathbf{x}\| = \|\mathbf{x}\|$ for every $\mathbf{x}$. If $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$, then $|\lambda|\|\mathbf{x}\| = \|\mathbf{x}\|$, so $|\lambda| = 1$.

Since $A$ is symmetric, all its eigenvalues are real. A real number with absolute value 1 is $1$ or $-1$. Hence $1$ and $-1$ are the only possible eigenvalues.
