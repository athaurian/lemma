---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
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

Let $\lambda$ be an eigenvalue of a linear operator $T : V \to V$. Prove that the eigenvectors of $T$ corresponding to $\lambda$ are the nonzero vectors in the kernel of $\lambda I - T$.

## Hint

Unfold the definitions: $\mathbf{x}$ is an eigenvector with eigenvalue $\lambda$ iff $\mathbf{x} \neq \mathbf{0}$ and $T(\mathbf{x}) = \lambda \mathbf{x}$.

## Solution

For any $\mathbf{x} \in V$,
$$T(\mathbf{x}) = \lambda \mathbf{x} \iff \lambda \mathbf{x} - T(\mathbf{x}) = \mathbf{0} \iff (\lambda I - T)(\mathbf{x}) = \mathbf{0} \iff \mathbf{x} \in \ker(\lambda I - T).$$
An eigenvector is by definition a nonzero vector satisfying $T(\mathbf{x}) = \lambda \mathbf{x}$. Hence the eigenvectors of $T$ corresponding to $\lambda$ are exactly the nonzero vectors in $\ker(\lambda I - T)$.
