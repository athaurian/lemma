---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

Since the standard basis for $R^n$ is so simple, why would one want to represent a linear operator on $R^n$ in another basis?

## Hint

Think of what the matrix of an operator looks like when the basis is made of eigenvectors.

## Solution

The standard basis gives the simplest matrix in general, but not the simplest matrix of a particular operator. Choosing a basis adapted to the operator can make its matrix diagonal or triangular, which exposes the eigenvalues at once, makes powers and polynomials of the operator easy to compute, and simplifies solving $T(\mathbf{x}) = \mathbf{b}$ when the system is diagonal. For example, the operator with standard matrix $\begin{bmatrix} 3 & -1 \\ -1 & 3 \end{bmatrix}$ becomes $\begin{bmatrix} 2 & 0 \\ 0 & 4 \end{bmatrix}$ in the basis $\{(1,1),(1,-1)\}$. Representing $T$ in another basis trades a fixed simple basis for a simple matrix of $T$.
