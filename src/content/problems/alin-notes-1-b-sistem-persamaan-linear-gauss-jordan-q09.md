---
id: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Notes Aljabar Linear - Sistem Persamaan Linear (Gauss-Jordan)"
paper_slug: "alin-notes-1-b-sistem-persamaan-linear-gauss-jordan"
question_number: 9
question_label: "SPL dengan tak hingga banyak penyelesaian"
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-1-b-sistem-persamaan-linear-gauss-jordan-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 39)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/1.b Sistem Persamaan Linear Gauss-Jordan.pdf (p. 41)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks augmented spl dalam bentuk ebt:

$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 8 & 2 \\ 0 & 1 & 0 & 3 & 0 \\ 0 & 0 & 1 & 2 & 4 \end{array}\right]$$

Parameter utama dan bebas.

## Hint

A column with a leading 1 is a basic (utama) parameter, and every other variable column is free (bebas).

## Solution

The leading 1s stand in columns 1, 2, 3, so $x_1, x_2, x_3$ are the parameter utama, and column 4 has no leading 1, so $x_4$ is the parameter bebas.

Reading the rows:

$$x_1 + 8x_4 = 2, \quad x_2 + 3x_4 = 0, \quad x_3 + 2x_4 = 4.$$

Penyelesaian umum, with $x_4 = t$:

$$x_1 = 2 - 8t, \quad x_2 = -3t, \quad x_3 = 4 - 2t, \quad x_4 = t.$$

Penyelesaian khusus, taking $t = 2$:

$$x_1 = -14, \quad x_2 = -6, \quad x_3 = 0, \quad x_4 = 2.$$

The parameter count agrees with the rule: 3 utama + 1 bebas = 4 unknowns.