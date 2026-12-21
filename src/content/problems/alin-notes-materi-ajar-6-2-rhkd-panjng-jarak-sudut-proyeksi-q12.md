---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 12
question_label: "Latihan 2.3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer slide (p. 21) prints d(u,v) <= d(u,w) + d(w,u) for the triangle inequality, which is a typo for d(w,v) since d(w,u) = d(u,w). The solution states the correct form."
  - "Academic year and term are not printed on the slides."
---

## Problem

Sebutkan semua sifat-sifat jarak antara dua vektor.

Catatan

- Apakah jarak vektor bisa bernilai negatif?
- Apakah jarak dari $\mathbf{a}$ ke $\mathbf{b}$ sama dengan jarak $\mathbf{b}$ ke $\mathbf{a}$?
- Apakah jarak $\mathbf{a}$ ke $\mathbf{c}$ sama dengan jarak dari $\mathbf{a}$ ke $\mathbf{b}$ ditambah jarak dari $\mathbf{c}$ ke $\mathbf{b}$?
- Jarak $\mathbf{a}$ ke $\mathbf{b}$ sama dengan 0, apa kesimpulannya?

## Hint

Start from $d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\|$ and use the properties of the norm. For the third question compare the general inequality with the equality case.

## Solution

For all $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in an inner product space $V$, the distance $d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\|$ satisfies:

a. $d(\mathbf{u},\mathbf{v}) \ge 0$.
b. $d(\mathbf{u},\mathbf{v}) = 0$ jika dan hanya jika $\mathbf{u} = \mathbf{v}$.
c. $d(\mathbf{u},\mathbf{v}) = d(\mathbf{v},\mathbf{u})$.
d. $d(\mathbf{u},\mathbf{v}) \le d(\mathbf{u},\mathbf{w}) + d(\mathbf{w},\mathbf{v})$ (ketidaksamaan segitiga).

Each follows from the norm properties: (a) from $\|\mathbf{x}\| \ge 0$, (b) from $\|\mathbf{x}\| = 0 \iff \mathbf{x} = \mathbf{0}$, (c) from $\|\mathbf{x}\| = \|-\mathbf{x}\|$, and (d) from the triangle inequality applied to $\mathbf{u}-\mathbf{v} = (\mathbf{u}-\mathbf{w}) + (\mathbf{w}-\mathbf{v})$.

The questions in the notes:

- Jarak tidak pernah negatif, karena $d(\mathbf{u},\mathbf{v}) = \|\mathbf{u}-\mathbf{v}\| \ge 0$.
- Ya, jaraknya simetris, $d(\mathbf{a},\mathbf{b}) = d(\mathbf{b},\mathbf{a})$.
- Tidak selalu sama. Yang berlaku adalah $d(\mathbf{a},\mathbf{c}) \le d(\mathbf{a},\mathbf{b}) + d(\mathbf{b},\mathbf{c})$, dan karena $d(\mathbf{c},\mathbf{b}) = d(\mathbf{b},\mathbf{c})$ bentuk yang ditanyakan adalah ketidaksamaan segitiga. Kesamaan berlaku hanya pada kasus khusus, misalnya jika $\mathbf{b}$ terletak pada ruas garis antara $\mathbf{a}$ dan $\mathbf{c}$. Contoh penyangkal: $\mathbf{a} = (0,0)$, $\mathbf{b} = (1,0)$, $\mathbf{c} = (0,1)$ memberi $d(\mathbf{a},\mathbf{c}) = \sqrt{2}$ dan $d(\mathbf{a},\mathbf{b}) + d(\mathbf{b},\mathbf{c}) = 1 + \sqrt{2}$.
- Jika $d(\mathbf{a},\mathbf{b}) = 0$ maka $\|\mathbf{a}-\mathbf{b}\| = 0$, sehingga $\mathbf{a}-\mathbf{b} = \mathbf{0}$ dan $\mathbf{a} = \mathbf{b}$.
