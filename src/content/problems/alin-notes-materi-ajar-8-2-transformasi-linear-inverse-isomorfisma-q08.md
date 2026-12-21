---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 8
question_label: "Contoh 13"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide states the answer next to a figure. The task to determine kernel, range, nullity, and rank is taken from the slide title."
  - "The figure is a sketch of vectors projected onto the x-axis. It is described in the solution instead of being embedded."
---

## Problem

Contoh 13: kernel, range, nulitas, dan rank

Transformasi $T_3: \mathbb{R}^2 \to \mathbb{R}^2$ proyeksi pada sumbu-$x$.

Tentukan $\operatorname{Kernel}(T_3)$, $\operatorname{Range}(T_3)$, nulitas $T_3$, dan rank $T_3$.

## Hint

Projection sends $(x,y)$ to $(x,0)$. The kernel is everything that collapses to the origin, and the range is everything that can appear as an output.

## Solution

The projection is $\begin{bmatrix} x \\ y \end{bmatrix} \mapsto \begin{bmatrix} x \\ 0 \end{bmatrix}$, with standard matrix

$$[T_3] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}.$$

- Kernel: $\begin{bmatrix} x \\ 0 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$ exactly when $x = 0$, so the kernel is the set of all vertical vectors, $\operatorname{Kernel}(T_3) = L_1 = \left\{\begin{bmatrix} 0 \\ y \end{bmatrix} : y \in \mathbb{R}\right\}$.
- Range: every output has second component $0$, so the range is the set of all horizontal vectors, $\operatorname{Range}(T_3) = L_2 = \left\{\begin{bmatrix} x \\ 0 \end{bmatrix} : x \in \mathbb{R}\right\}$.
- Nulitas: $L_1$ is spanned by $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$, so $\operatorname{nulitas}(T_3) = 1$.
- Rank: $L_2$ is spanned by $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$, so $\operatorname{rank}(T_3) = 1$.

The rank-nullity theorem holds: $1 + 1 = 2 = \dim(\mathbb{R}^2)$.
