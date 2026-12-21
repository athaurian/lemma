---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 24
question_label: "Latihan Soal B/S dan Isian"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 44)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide is a photograph of a projected page with handwritten answers. Items 1 and 2 are marked S, item 3 is marked B, items 6 and 7 are marked S."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. Setiap himpunan ortogonal pasti bergantung linear B/S
2. Setiap himpunan bebas linear pasti ortogonal B/S
3. Setiap himpunan ortonormal pasti bebas linear B/S
4. Setiap himpunan ortonormal adalah basis B/S
5. B himpunan ortogonal di V, B bebas linear jika $\ldots$
6. $W \cup W^\perp = V$ B/S
7. $U = \{(a,0,0) \mid a \in R\}$, $U^\perp = \{(0,\beta,0) \mid \beta \in R\}$ B/S

## Hint

Recall that an orthogonal set is linearly independent only when it contains no zero vector, and that an orthonormal set is a basis only when it spans the space. For item 6 compare the union $W \cup W^\perp$ with the direct sum $W \oplus W^\perp$.

## Solution

1. **S.** Himpunan ortogonal yang tidak memuat vektor nol justru bebas linear. Contoh penyangkal: $\{\mathbf{0}\}$ ortogonal tetapi bergantung linear.
2. **S.** Contoh: $\{(1,0), (1,1)\}$ di $R^2$ bebas linear, tetapi hasil kali titiknya $1 \neq 0$.
3. **B.** Himpunan ortonormal ortogonal dan setiap vektornya bukan vektor nol, sehingga bebas linear.
4. **S.** Himpunan ortonormal adalah basis hanya jika membangun $V$. Contoh: $\{(1,0)\}$ ortonormal di $R^2$ tetapi bukan basis.
5. B bebas linear jika **B tidak memuat vektor nol**.
6. **S.** Yang benar adalah $W \oplus W^\perp = V$ untuk $V$ berdimensi hingga, bukan gabungan himpunannya. Contoh: $V = R^2$ dan $W$ sumbu-$x$, maka $W \cup W^\perp$ adalah gabungan kedua sumbu, dan misalnya $(1,1)$ tidak ada di dalamnya.
7. **S.** $U$ adalah sumbu-$x$ di $R^3$, sehingga $U^\perp$ adalah bidang-$yz$, yaitu $\{(0,\beta,\gamma) \mid \beta,\gamma \in R\}$. Himpunan $\{(0,\beta,0)\}$ hanya sumbu-$y$ dan tidak memuat $(0,0,1)$.
