---
id: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Matriks Ortogonal, Proses Gram-Schmidt, Dekomposisi QR (Materi Ajar 6_3, Jan 2023)"
paper_slug: "alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1"
question_number: 6
question_label: "Contoh 13"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-22-materi-ajar-6-3-rhkd-matriks-ortogonal-proses-g-s-dekomposisi-jan2023-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/22_Materi Ajar 6_3 RHKD Matriks Ortogonal Proses G-S Dekomposisi Jan2023 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Lecture slide example from the Ruang Hasil Kali Dalam (bagian 3) deck. No rubric or answer key exists."
  - "The slide prints the Gram-Schmidt coefficient for v3 as 1/(3/2). The correct value is <u3,v2>/||v2||^2 = (1/2)/(3/2) = 1/3, which matches the printed v3 = (2/3, 2/3, -2/3)."
---

## Problem

Diberikan basis dari $R^3$ berikut ini $B = \{(0, 1, 1), (1, 0, 1), (1, 1, 0)\}$. Ubahlah basis tersebut ke dalam basis ortonormal dengan menerapkan proses Gram-Schmidt.

## Hint

Set $\mathbf{v}_1 = \mathbf{u}_1$. For each next vector subtract its projections on the previous $\mathbf{v}$'s, then divide every $\mathbf{v}$ by its norm at the end.

## Solution

Denote $\mathbf{u}_1 = (0,1,1)$, $\mathbf{u}_2 = (1,0,1)$, $\mathbf{u}_3 = (1,1,0)$.

1. $\mathbf{v}_1 = \mathbf{u}_1 = (0,1,1)$.

2.
$$\mathbf{v}_2 = \mathbf{u}_2 - \frac{\langle \mathbf{u}_2, \mathbf{v}_1\rangle}{\|\mathbf{v}_1\|^2}\mathbf{v}_1 = (1,0,1) - \frac{1}{2}(0,1,1) = \left(1,-\frac{1}{2},\frac{1}{2}\right).$$

3.
$$\mathbf{v}_3 = \mathbf{u}_3 - \frac{\langle \mathbf{u}_3, \mathbf{v}_1\rangle}{\|\mathbf{v}_1\|^2}\mathbf{v}_1 - \frac{\langle \mathbf{u}_3, \mathbf{v}_2\rangle}{\|\mathbf{v}_2\|^2}\mathbf{v}_2 = (1,1,0) - \frac{1}{2}(0,1,1) - \frac{1}{3}\left(1,-\frac{1}{2},\frac{1}{2}\right) = \left(\frac{2}{3},\frac{2}{3},-\frac{2}{3}\right).$$

4. The orthogonal basis is $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$.

Finally normalize. Since $\|\mathbf{v}_1\| = \sqrt{2}$, $\|\mathbf{v}_2\| = \sqrt{\frac{3}{2}} = \frac{\sqrt{6}}{2}$ and $\|\mathbf{v}_3\| = \frac{2}{\sqrt{3}}$,

$$B'' = \left\{\left(0,\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\right), \left(\frac{\sqrt{6}}{3},-\frac{\sqrt{6}}{6},\frac{\sqrt{6}}{6}\right), \left(\frac{\sqrt{3}}{3},\frac{\sqrt{3}}{3},-\frac{\sqrt{3}}{3}\right)\right\}.$$
