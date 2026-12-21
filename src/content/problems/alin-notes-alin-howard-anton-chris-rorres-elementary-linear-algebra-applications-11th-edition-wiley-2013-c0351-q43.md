---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 358 / book p. 344)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be a square matrix such that $A^3 = A$. What can you say about the eigenvalues of $A$?

## Hint

Apply $A^3 = A$ to an eigenvector.

## Solution

If $\lambda$ is an eigenvalue of $A$ with eigenvector $\mathbf{v} \ne \mathbf{0}$, then $A^3\mathbf{v} = \lambda^3\mathbf{v}$ and $A\mathbf{v} = \lambda\mathbf{v}$. Since $A^3 = A$,
$$\lambda^3\mathbf{v} = \lambda\mathbf{v} \implies (\lambda^3 - \lambda)\mathbf{v} = \mathbf{0} \implies \lambda^3 - \lambda = 0,$$
because $\mathbf{v} \ne \mathbf{0}$. Factoring,
$$\lambda(\lambda - 1)(\lambda + 1) = 0,$$
so every eigenvalue of $A$ is one of
$$\lambda \in \{-1, 0, 1\}.$$
