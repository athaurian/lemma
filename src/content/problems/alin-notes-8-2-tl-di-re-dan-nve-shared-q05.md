---
id: "alin-notes-8-2-tl-di-re-dan-nve-shared-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.2 Transformasi Linear di Ruang Euclid dan Nilai Eigen"
paper_slug: "alin-notes-8-2-tl-di-re-dan-nve-shared"
question_number: 5
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.2 TL di RE dan NVE shared.pdf (p. 14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The continuation on page 15 adds that T cannot be represented by matrix multiplication."
---

## Problem

Contoh 5: Apakah T TL?

• Didefinisikan $T \begin{bmatrix} a \\ b \\ c \end{bmatrix} = \begin{bmatrix} ab \\ -c \end{bmatrix}$

• Buktikan bahwa $T$ bukan TL dengan menunjukkan salah satu dari dua syarat tidak dipenuhi.

## Hint

Test additivity with two basis vectors, or homogeneity with a vector and a scalar multiple.

## Solution

Take $u = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$ and $v = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}$, so $u + v = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}$.

$$T(u + v) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \qquad T(u) + T(v) = \begin{bmatrix} 0 \\ 0 \end{bmatrix} + \begin{bmatrix} 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$

Since $T(u + v) \neq T(u) + T(v)$, the additivity condition fails and $T$ is not linear.

The homogeneity condition also fails: with $w = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}$,

$$T(2w) = T\begin{bmatrix} 2 \\ 2 \\ 0 \end{bmatrix} = \begin{bmatrix} 4 \\ 0 \end{bmatrix} \neq 2T(w) = \begin{bmatrix} 2 \\ 0 \end{bmatrix}.$$

The first component $ab$ is a product rather than a linear combination of $a$, $b$, $c$, so no matrix $A$ can satisfy $T\begin{bmatrix} a \\ b \\ c \end{bmatrix} = A\begin{bmatrix} a \\ b \\ c \end{bmatrix}$.
