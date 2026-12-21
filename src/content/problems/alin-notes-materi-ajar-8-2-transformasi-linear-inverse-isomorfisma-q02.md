---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 2
question_label: "Contoh 9"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 9: komposisi dua rotasi

Rotasi kemudian rotasi. Misalkan $T_1$ adalah rotasi sebesar $\beta$ dan $T_2$ adalah rotasi sebesar $\alpha$ terhadap titik asal.

Apakah $T_2(T_1(\mathbf{a})) = T_1(T_2(\mathbf{a}))$?

## Hint

Write each rotation as a $2 \times 2$ matrix and compare the two products. The angle addition formulas decide the question.

## Solution

The standard matrix of a rotation by $\theta$ is

$$R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

Therefore $T_1(\mathbf{a}) = R_\beta\mathbf{a}$ and $T_2(\mathbf{a}) = R_\alpha\mathbf{a}$, and

$$R_\alpha R_\beta = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}\begin{bmatrix} \cos\beta & -\sin\beta \\ \sin\beta & \cos\beta \end{bmatrix} = \begin{bmatrix} \cos(\alpha+\beta) & -\sin(\alpha+\beta) \\ \sin(\alpha+\beta) & \cos(\alpha+\beta) \end{bmatrix} = R_{\alpha+\beta},$$

using $\cos\alpha\cos\beta - \sin\alpha\sin\beta = \cos(\alpha+\beta)$ and $\sin\alpha\cos\beta + \cos\alpha\sin\beta = \sin(\alpha+\beta)$. The same computation with $\alpha$ and $\beta$ exchanged gives $R_\beta R_\alpha = R_{\beta+\alpha}$. Since $\alpha + \beta = \beta + \alpha$,

$$T_2(T_1(\mathbf{a})) = R_{\alpha+\beta}\mathbf{a} = T_1(T_2(\mathbf{a}))$$

for every vector $\mathbf{a}$. Yes, two rotations about the origin commute, and their composition is again a rotation, by $\alpha + \beta$.
