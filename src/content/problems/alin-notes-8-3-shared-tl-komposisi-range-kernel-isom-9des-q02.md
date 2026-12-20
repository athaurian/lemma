---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 2
question_label: "Contoh 9"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The rotation diagram is not reproduced; T1 and T2 are read from it as rotations by beta and alpha about the origin."
---

## Problem

Contoh 9: Komposisi dua rotasi

Rotasi kemudian rotasi

Apakah $T_2(T_1(a)) = T_1(T_2(a))$?

## Hint

A rotation is a linear map with matrix $R_\theta$. Compute both products $R_\alpha R_\beta$ and $R_\beta R_\alpha$ and compare them.

## Solution

In the figure $T_1$ rotates by $\beta$ and $T_2$ rotates by $\alpha$, both about the origin, so

$$R_\beta = \begin{bmatrix} \cos\beta & -\sin\beta \\ \sin\beta & \cos\beta \end{bmatrix}, \qquad R_\alpha = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}.$$

By the angle addition formulas,

$$R_\alpha R_\beta = \begin{bmatrix} \cos(\alpha+\beta) & -\sin(\alpha+\beta) \\ \sin(\alpha+\beta) & \cos(\alpha+\beta) \end{bmatrix} = R_{\alpha+\beta},$$

and likewise $R_\beta R_\alpha = R_{\beta+\alpha} = R_{\alpha+\beta}$. Hence

$$T_2(T_1(a)) = R_\alpha R_\beta\, a = R_{\alpha+\beta}\, a = R_\beta R_\alpha\, a = T_1(T_2(a))$$

for every vector $a$. The answer is yes: two rotations about the origin commute, and both compositions rotate $a$ through the total angle $\alpha + \beta$.

This is special to rotations. In general the composition of linear transformations is not commutative, as Contoh 10 shows.
