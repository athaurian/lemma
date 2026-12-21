---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs

38. We know from Table 1 that similar matrices, $A$ and $B$, have the same eigenvalues. However, it is not true that those eigenvalues have the same corresponding eigenvectors for the two matrices. Prove that if $B=P^{-1}AP$, and $\mathbf{v}$ is an eigenvector of $B$ corresponding to the eigenvalue $\lambda$, then $P\mathbf{v}$ is the eigenvector of $A$ corresponding to $\lambda$.

## Hint

Start from $B\mathbf{v}=\lambda\mathbf{v}$ and use $AP=PB$.

## Solution

Since $B=P^{-1}AP$, we have $PB=AP$. If $B\mathbf{v}=\lambda\mathbf{v}$, then
$$A(P\mathbf{v})=(AP)\mathbf{v}=(PB)\mathbf{v}=P(B\mathbf{v})=P(\lambda\mathbf{v})=\lambda(P\mathbf{v}).$$
Also $P\mathbf{v}\ne 0$, because $P$ is invertible and $\mathbf{v}\ne 0$. Thus $P\mathbf{v}$ is an eigenvector of $A$ corresponding to the eigenvalue $\lambda$.
