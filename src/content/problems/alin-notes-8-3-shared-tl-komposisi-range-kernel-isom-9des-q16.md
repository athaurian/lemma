---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 16
question_label: "LATIHAN C"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 41)"
rubric_files: []
has_diagram: false
---

## Problem

C. Apa kaitan Kernel suatu transformasi linier dengan ruang eigen?

## Hint

An eigenvector of $T$ with eigenvalue $\lambda$ satisfies $T(v) = \lambda v$, which is the same as $(T - \lambda I)(v) = 0$. What does this say when $\lambda = 0$?

## Solution

Let $T : V \to V$ be linear. For a scalar $\lambda$ the eigenspace is

$$E_\lambda = \{v \in V : T(v) = \lambda v\} = \operatorname{Ker}(T - \lambda I).$$

For $\lambda = 0$ this gives

$$E_0 = \operatorname{Ker}(T),$$

so the kernel of $T$ is exactly the eigenspace belonging to the eigenvalue $0$. Every nonzero vector in the kernel is an eigenvector with eigenvalue $0$, and conversely every eigenvector with eigenvalue $0$ lies in the kernel. Consequently, $0$ is an eigenvalue of $T$ exactly when $\operatorname{Ker}(T) \neq \{0\}$, that is, when $T$ is not invertible.

For $\lambda \neq 0$ the two spaces are disjoint apart from $0$: if $v \in \operatorname{Ker}(T)$ is also in $E_\lambda$, then $\lambda v = T(v) = 0$ and hence $v = 0$. If $0$ is an eigenvalue, then $\dim(\operatorname{Ker}(T))$ is its geometric multiplicity.
