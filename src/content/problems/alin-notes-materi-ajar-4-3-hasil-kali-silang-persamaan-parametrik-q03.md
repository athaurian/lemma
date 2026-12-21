---
id: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 4.3 Hasil Kali Silang, Persamaan Parametrik"
paper_slug: "alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik"
question_number: 3
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-3-hasil-kali-silang-persamaan-parametrik-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_3 Hasil Kali Silang, Persamaan Parametrik.pdf (p. 15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide ends the computation with y = (2/3)x - 7/3, but the line through A(1, 3) with slope 2/3 is y = (2/3)x + 7/3. The minus sign is a typo, since (2/3) - (7/3) = -5/3 is not 3."
---

## Problem

Persamaan garis $l$ adalah:

$$y - a_2 = \frac{c_2 - b_2}{c_1 - b_1}(x - a_1)$$

Garis $l$ sejajar dengan vektor $\mathbf{v}$, maka arah/gradiennya sama dengan arah $\mathbf{v}$. Dengan menggunakan persamaan $y - y_1 = m(x - x_1)$ diperoleh persamaan garisnya.

Contoh 5: Diberikan $A(1,3)$, $B(3,1)$, dan $C(6,3)$, maka persamaan garis $l$ adalah

## Hint

The line passes through $A$ and is parallel to $\mathbf{v} = \overrightarrow{BC}$, so its slope is the slope of the segment from $B$ to $C$. Then substitute $A$ into $y - y_1 = m(x - x_1)$.

## Solution

The direction of $l$ is $\mathbf{v} = \overrightarrow{BC} = C - B = (6 - 3, 3 - 1) = (3, 2)$, so the slope is

$$m = \frac{c_2 - b_2}{c_1 - b_1} = \frac{3 - 1}{6 - 3} = \frac{2}{3}.$$

Using the point $A(1, 3)$ in $y - y_1 = m(x - x_1)$:

$$y - 3 = \frac{2}{3}(x - 1) \implies y = \frac{2}{3}x - \frac{2}{3} + 3 = \frac{2}{3}x + \frac{7}{3}.$$

Check: at $x = 1$, $y = 2/3 + 7/3 = 3$, so the line passes through $A$. The slide prints $y = \frac{2}{3}x - \frac{7}{3}$, which gives $y = -5/3$ at $x = 1$ and therefore does not pass through $A$. The correct intercept is $+7/3$.
