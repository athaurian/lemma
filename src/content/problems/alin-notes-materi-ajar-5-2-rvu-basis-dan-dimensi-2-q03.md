---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 3
question_label: "Latihan 3 no. 2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise (Latihan 3) from the RVU Basis dan Dimensi deck, with the printed answer BENAR. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 3: Kombinasi linear

Apakah setiap vektor di $R^3$ merupakan kombinasi linier $\mathbf{i}$, $\mathbf{j}$, dan $\mathbf{k}$?

## Hint

Take an arbitrary vector $\mathbf{u} = (a, b, c)$ and read off the coefficients from the standard basis vectors.

## Solution

Yes, as printed on the slide ("BENAR"). Let $\mathbf{u} = (a, b, c)$ be any vector of $R^3$. Since $\mathbf{i} = (1, 0, 0)$, $\mathbf{j} = (0, 1, 0)$ and $\mathbf{k} = (0, 0, 1)$,
$$\mathbf{u} = (a, b, c) = a(1, 0, 0) + b(0, 1, 0) + c(0, 0, 1) = a\mathbf{i} + b\mathbf{j} + c\mathbf{k}.$$

So every vector of $R^3$ is a linear combination of $\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$, which means that $\{\mathbf{i}, \mathbf{j}, \mathbf{k}\}$ spans $R^3$.
