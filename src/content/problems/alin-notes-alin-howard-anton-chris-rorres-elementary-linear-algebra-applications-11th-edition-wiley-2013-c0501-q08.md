---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

If $A$ and $B$ are similar matrices, say $B = P^{-1}AP$, then it follows from Exercise 23 that $A$ and $B$ have the same eigenvalues. Suppose that $\lambda$ is one of the common eigenvalues and $\mathbf{x}$ is a corresponding eigenvector of $A$. See if you can find an eigenvector of $B$ corresponding to $\lambda$ (expressed in terms of $\lambda$, $\mathbf{x}$, $B$, and $P$).

## Hint

Multiply $B = P^{-1}AP$ by $P^{-1}$ on the right and use $A\mathbf{x} = \lambda \mathbf{x}$.

## Solution

Take $\mathbf{y} = P^{-1}\mathbf{x}$. Then
$$B\mathbf{y} = (P^{-1}AP)(P^{-1}\mathbf{x}) = P^{-1}A\mathbf{x} = P^{-1}(\lambda \mathbf{x}) = \lambda P^{-1}\mathbf{x} = \lambda \mathbf{y}.$$
Since $\mathbf{x} \neq \mathbf{0}$ and $P^{-1}$ is invertible, $\mathbf{y} \neq \mathbf{0}$. Hence $\mathbf{y} = P^{-1}\mathbf{x}$ is an eigenvector of $B$ corresponding to $\lambda$.

Equivalently, from $B\mathbf{y} = \lambda\mathbf{y}$ with $\mathbf{y} = P^{-1}\mathbf{x}$, we can write $P B P^{-1}\mathbf{x} = \lambda \mathbf{x}$, which recovers $A\mathbf{x} = \lambda \mathbf{x}$.
