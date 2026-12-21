---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 5
question_label: "Contoh 12"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
---

## Problem

$$B = \left\{(0,1,1), \left(1,-\frac{1}{2},\frac{1}{2}\right), \left(\frac{2}{3},\frac{2}{3},-\frac{2}{3}\right)\right\}, \qquad \mathbf{a} = (1,1,1).$$

$B$ adalah basis ortogonal dari ruang vektor $V$, $\mathbf{a}$ adalah vektor di $V$ maka $\mathbf{a}$ dapat dinyatakan sebagai kombinasi linier vektor-vektor basis.

## Hint

For an orthogonal basis the coefficient of $\mathbf{u}_i$ is $\langle \mathbf{a}, \mathbf{u}_i\rangle / \|\mathbf{u}_i\|^2$. Compute one inner product and one squared norm per vector.

## Solution

Compute the inner products with $\mathbf{a} = (1,1,1)$ and the squared norms:

- $\mathbf{u}_1 = (0,1,1)$: $\langle \mathbf{a},\mathbf{u}_1\rangle = 2$ and $\|\mathbf{u}_1\|^2 = 2$, so the coefficient is $1$.
- $\mathbf{u}_2 = \left(1,-\frac{1}{2},\frac{1}{2}\right)$: $\langle \mathbf{a},\mathbf{u}_2\rangle = 1 - \frac{1}{2} + \frac{1}{2} = 1$ and $\|\mathbf{u}_2\|^2 = 1 + \frac{1}{4} + \frac{1}{4} = \frac{3}{2}$, so the coefficient is $\frac{2}{3}$.
- $\mathbf{u}_3 = \left(\frac{2}{3},\frac{2}{3},-\frac{2}{3}\right)$: $\langle \mathbf{a},\mathbf{u}_3\rangle = \frac{2}{3}$ and $\|\mathbf{u}_3\|^2 = \frac{4}{9} + \frac{4}{9} + \frac{4}{9} = \frac{4}{3}$, so the coefficient is $\frac{1}{2}$.

Therefore

$$\mathbf{a} = 1(0,1,1) + \frac{2}{3}\left(1,-\frac{1}{2},\frac{1}{2}\right) + \frac{1}{2}\left(\frac{2}{3},\frac{2}{3},-\frac{2}{3}\right), \qquad [\mathbf{a}]_B = \left(1, \frac{2}{3}, \frac{1}{2}\right).$$
