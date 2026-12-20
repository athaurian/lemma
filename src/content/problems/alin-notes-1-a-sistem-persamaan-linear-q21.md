---
id: "alin-notes-1-a-sistem-persamaan-linear-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 21
question_label: "Spl homogen : tak hingga banyak solusi"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q21.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

Spl homogen : tak hingga banyak solusi

$$\begin{aligned} x + y - 3z &= 0 \\ 2x + y - 4z &= 0 \\ 4x + 2y - 8z &= 0 \end{aligned}$$

## Hint

A homogeneous system is always consistent, since the zero vector solves it. Reduce the coefficient matrix. Non-trivial solutions exist exactly when there is a free parameter.

## Solution

$$\left(\begin{array}{ccc|c} 1 & 1 & -3 & 0 \\ 2 & 1 & -4 & 0 \\ 4 & 2 & -8 & 0 \end{array}\right) \xrightarrow{\text{obe}} \left(\begin{array}{ccc|c} 1 & 0 & -1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right)$$

Concretely, $R_2 \leftarrow R_2 - 2R_1$ gives $[0, -1, 2 \mid 0]$ and $R_3 \leftarrow R_3 - 4R_1$ gives $[0, -2, 4 \mid 0]$, which is twice the new second row.

The reduced matrix gives $x - z = 0$ and $y - 2z = 0$, so $x = z$ and $y = 2z$ with $z$ free:

$$\{(t, 2t, t) \mid t \in \mathbb{R}\}.$$

The homogeneous system has non-trivial solutions precisely because there is at least one free parameter.
