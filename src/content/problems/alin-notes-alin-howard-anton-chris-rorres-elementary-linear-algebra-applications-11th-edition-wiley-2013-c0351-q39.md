---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 13
question_label: "13"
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

A square matrix $A$ is called nilpotent if $A^n = 0$ for some positive integer $n$. What can you say about the eigenvalues of a nilpotent matrix?

## Hint

Apply $A^n$ to an eigenvector.

## Solution

Every eigenvalue of a nilpotent matrix is $0$.

Indeed, let $\lambda$ be an eigenvalue of $A$ with eigenvector $\mathbf{v} \ne \mathbf{0}$. Then $A\mathbf{v} = \lambda\mathbf{v}$ and, by induction, $A^n\mathbf{v} = \lambda^n\mathbf{v}$. Since $A$ is nilpotent, $A^n = 0$ for some $n$, so
$$\lambda^n\mathbf{v} = A^n\mathbf{v} = \mathbf{0}.$$
Because $\mathbf{v} \ne \mathbf{0}$, this forces $\lambda^n = 0$, hence $\lambda = 0$. (Over the complex numbers the same argument applies, so all eigenvalues, real and complex, are $0$.)
