---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 20
question_label: "Post-test C"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Post-test C

Apa kaitan Kernel suatu transformasi linear dengan ruang eigen?

## Hint

An eigenvector for $\lambda$ satisfies $T(\mathbf{v}) = \lambda\mathbf{v}$, that is $(T - \lambda I)(\mathbf{v}) = \mathbf{0}$. Look at what happens for $\lambda = 0$.

## Solution

Let $T: V \to V$ be a linear operator. The eigenspace belonging to an eigenvalue $\lambda$ is

$$E_\lambda = \operatorname{Kernel}(T - \lambda I) = \left\{\mathbf{v} \in V : T(\mathbf{v}) = \lambda\mathbf{v}\right\}.$$

For $\lambda = 0$ this is

$$E_0 = \operatorname{Kernel}(T - 0 \cdot I) = \operatorname{Kernel}(T).$$

So the kernel of $T$ is exactly the eigenspace for the eigenvalue $0$, when $0$ is an eigenvalue. Concretely:

- Every nonzero vector in $\operatorname{Kernel}(T)$ is an eigenvector with eigenvalue $0$, since $T(\mathbf{v}) = \mathbf{0} = 0 \cdot \mathbf{v}$.
- $0$ is an eigenvalue of $T$ if and only if $\operatorname{Kernel}(T) \neq \{\mathbf{0}\}$, that is, if and only if $T$ is not one-to-one.
- The geometric multiplicity of the eigenvalue $0$ equals $\operatorname{nulitas}(T) = \dim\left(\operatorname{Kernel}(T)\right)$.

For an eigenvalue $\lambda \neq 0$ the eigenspace $E_\lambda$ intersects the kernel only in $\{\mathbf{0}\}$, because $T(\mathbf{v}) = \lambda\mathbf{v} = \mathbf{0}$ with $\lambda \neq 0$ forces $\mathbf{v} = \mathbf{0}$.
