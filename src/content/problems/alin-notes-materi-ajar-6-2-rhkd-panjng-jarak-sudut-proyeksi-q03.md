---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 3
question_label: "Latihan (p. 8)"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide is a photograph of a projected page with items 1 and 2 already answered and items 3 and 4 blank. The full list is on page 9 of the source."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sebutkan sifat-sifat panjang vektor.

## Hint

Recall the norm axioms for an inner product space: positivity and definiteness, the inequality that bounds an inner product by a product of norms, and the inequality that bounds the norm of a sum.

## Solution

For every $\mathbf{u}, \mathbf{v}$ in an inner product space $V$, with $\|\mathbf{u}\| = \sqrt{\langle\mathbf{u}, \mathbf{u}\rangle}$:

a. $\|\mathbf{u}\| \ge 0$.

b. $\|\mathbf{u}\| = 0$ jika dan hanya jika $\mathbf{u} = \mathbf{0}$.

c. $|\langle\mathbf{u}, \mathbf{v}\rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|$, the Cauchy-Schwarz inequality. For example, in $R^n$ this is $|\mathbf{u}\cdot\mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|$.

d. $\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|$, the triangle inequality. It follows from Cauchy-Schwarz:
$$\|\mathbf{u}+\mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2\langle\mathbf{u},\mathbf{v}\rangle + \|\mathbf{v}\|^2 \le \|\mathbf{u}\|^2 + 2\|\mathbf{u}\|\|\mathbf{v}\| + \|\mathbf{v}\|^2 = (\|\mathbf{u}\| + \|\mathbf{v}\|)^2.$$

Another standard property, used in Latihan 2.2, is homogeneity: $\|k\mathbf{u}\| = |k|\,\|\mathbf{u}\|$ for every scalar $k$.
