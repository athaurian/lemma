---
id: "alin-notes-1-a-sistem-persamaan-linear-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 1.a Sistem Persamaan Linear"
paper_slug: "alin-notes-1-a-sistem-persamaan-linear"
question_number: 17
question_label: "SPL hingga banyak penyelesaian"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-a-sistem-persamaan-linear-q17.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.a Sistem Persamaan Linear.pdf (p. 71)"
rubric_files: []
has_diagram: false
---

## Problem

SPL hingga banyak penyelesaian

$$\begin{aligned} a + 4b &= 2 \\ 2a + 8b &= 4 \end{aligned}$$

## Hint

Subtract twice the first equation from the second. A zero row means a free parameter.

## Solution

The augmented matrix is

$$\left(\begin{array}{cc|c} 1 & 4 & 2 \\ 2 & 8 & 4 \end{array}\right) \xrightarrow{R_2 \leftarrow R_2 - 2R_1} \left(\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 0 & 0 \end{array}\right).$$

The second equation carries no information, so $b$ is a free parameter and $a = 2 - 4b$. The solution set is

$$\{(a, b) \mid a = 2 - 4t, \ b = t, \ t \in \mathbb{R}\}.$$

Here $a$ is the leading variable (parameter utama) and $b$ is free (parameter bebas).
