---
id: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.3 RHKD Matriks Ortogonal, Proses G-S"
paper_slug: "alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s"
question_number: 3
question_label: "Contoh 10"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-3-rhkd-matriks-orogonal-proses-g-s-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_3 RHKD Matriks Orogonal, Proses G-S.pdf (p. 9-10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 9 calls B a basis; the solution first checks it is orthonormal, which the coordinate formula of Teorema 6.4 requires."
---

## Problem

Diberikan basis $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ dengan

$$\mathbf{u}_1 = \left(0, \frac{1}{2}\sqrt{2}, \frac{1}{2}\sqrt{2}\right), \qquad \mathbf{u}_2 = \left(\frac{1}{3}\sqrt{6}, -\frac{1}{6}\sqrt{6}, \frac{1}{6}\sqrt{6}\right), \qquad \mathbf{u}_3 = \left(\frac{1}{3}\sqrt{3}, \frac{1}{3}\sqrt{3}, -\frac{1}{3}\sqrt{3}\right),$$

dan $\mathbf{a} = (1,1,1)$.

Nyatakan $\mathbf{a}$ sebagai kombinasi linear (terurut) vektor-vektor di $B$.

## Hint

Check first that $B$ is orthonormal: each vector has norm $1$ and the vectors are pairwise orthogonal. For an orthonormal basis the coordinates are just inner products, $[\mathbf{a}]_B = (\langle \mathbf{a}, \mathbf{u}_1\rangle, \langle \mathbf{a}, \mathbf{u}_2\rangle, \langle \mathbf{a}, \mathbf{u}_3\rangle)$.

## Solution

The vectors are unit vectors and pairwise orthogonal, so $B$ is an orthonormal basis of $R^3$. By the coordinate formula for an orthonormal basis (Teorema 6.4),

$$\mathbf{a} = \langle \mathbf{a}, \mathbf{u}_1\rangle \mathbf{u}_1 + \langle \mathbf{a}, \mathbf{u}_2\rangle \mathbf{u}_2 + \langle \mathbf{a}, \mathbf{u}_3\rangle \mathbf{u}_3.$$

Compute each coefficient:

$$\langle \mathbf{a}, \mathbf{u}_1\rangle = 0 + \frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2},$$

$$\langle \mathbf{a}, \mathbf{u}_2\rangle = \frac{\sqrt{6}}{3} - \frac{\sqrt{6}}{6} + \frac{\sqrt{6}}{6} = \frac{\sqrt{6}}{3},$$

$$\langle \mathbf{a}, \mathbf{u}_3\rangle = \frac{\sqrt{3}}{3} + \frac{\sqrt{3}}{3} - \frac{\sqrt{3}}{3} = \frac{\sqrt{3}}{3}.$$

Therefore

$$\mathbf{a} = \sqrt{2}\,\mathbf{u}_1 + \frac{\sqrt{6}}{3}\,\mathbf{u}_2 + \frac{\sqrt{3}}{3}\,\mathbf{u}_3, \qquad [\mathbf{a}]_B = \left(\sqrt{2}, \frac{\sqrt{6}}{3}, \frac{\sqrt{3}}{3}\right).$$

As a check, the right-hand side equals $(0,1,1) + \left(\frac{2}{3},-\frac{1}{3},\frac{1}{3}\right) + \left(\frac{1}{3},\frac{1}{3},-\frac{1}{3}\right) = (1,1,1) = \mathbf{a}$.
