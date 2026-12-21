---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 6
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed answer uses P1(2, 4, -1) although the problem states P1(2, 4, 1), and it reports the intersection point as (13/6, 20/6, 1/6), whose z-coordinate is not 0. The solution here uses the stated P1 and gives z = 0 at the xy-plane."
---

## Problem

Latihan 6

Carilah persamaan parametrik untuk garis $l$ yang melewati titik $P_1(2, 4, 1)$ dan titik $P_2(3, 0, 7)$.

Di titik manakah garis $l$ memotong bidang-$xy$?

## Hint

Take $\mathbf{v} = \overrightarrow{P_1P_2}$ as the direction and $P_1$ as the base point. The $xy$-plane is the set of points with $z = 0$.

## Solution

The direction vector is

$$\mathbf{v} = \overrightarrow{P_1P_2} = P_2 - P_1 = (3 - 2,\ 0 - 4,\ 7 - 1) = (1, -4, 6).$$

Since $\mathbf{v}$ is parallel to $l$ and $P_1(2, 4, 1)$ lies on $l$, the parametric equations are

$$x = 2 + t, \quad y = 4 - 4t, \quad z = 1 + 6t, \quad -\infty < t < \infty.$$

The line meets the $xy$-plane when $z = 0$:

$$1 + 6t = 0 \implies t = -\frac{1}{6}.$$

Then

$$x = 2 - \frac{1}{6} = \frac{11}{6}, \quad y = 4 + \frac{4}{6} = \frac{14}{3}.$$

The intersection point is $\left(\frac{11}{6}, \frac{14}{3}, 0\right)$.

The printed answer instead takes $P_1(2, 4, -1)$, which gives $z = -1 + 6t$, $t = 1/6$, and the point $(13/6, 20/6, 1/6)$. That point is not on the $xy$-plane, because its $z$-coordinate is $1/6$, not $0$.
