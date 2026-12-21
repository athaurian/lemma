---
id: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.2 RHKD Panjang, Jarak, Sudut, Proyeksi"
paper_slug: "alin-notes-materi-ajar-6-2-rhkd-panjng-jarak-sudut-proyeksi"
question_number: 11
question_label: "Latihan 2.2"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_2 RHKD Panjng, Jarak, Sudut, Proyeksi.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer key is printed on the same slide. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

1. B/S Panjang vektor bisa nol, negative atau positif
2. B/S vektor nol adalah satu-satunya vektor dengan panjang nol
3. B/S panang vektor $k\mathbf{a} = k \times |\mathbf{a}|$ ($k$ skalar)
4. Kapan panjang $\mathbf{a} + \mathbf{b}$ = panjang $\mathbf{a}$ ditambah panjang $\mathbf{b}$?

## Hint

Use the norm axioms $\|\mathbf{v}\| \ge 0$, $\|\mathbf{v}\| = 0 \iff \mathbf{v} = \mathbf{0}$, and $\|k\mathbf{v}\| = |k|\,\|\mathbf{v}\|$. For item 4, square both sides of the claimed equality and use $\langle\mathbf{a},\mathbf{b}\rangle = \|\mathbf{a}\|\|\mathbf{b}\|\cos\alpha$.

## Solution

1. **S.** Panjang vektor tidak pernah negatif, $\|\mathbf{v}\| \ge 0$. Nilainya bisa nol (hanya untuk $\mathbf{v} = \mathbf{0}$) atau positif.
2. **B.** $\|\mathbf{v}\| = 0$ jika dan hanya jika $\mathbf{v} = \mathbf{0}$.
3. **S.** Yang benar adalah $\|k\mathbf{a}\| = |k|\,\|\mathbf{a}\|$. Untuk $k < 0$ ruas kanan $k\|\mathbf{a}\|$ negatif, sedangkan panjang selalu non negatif. Contoh: $\mathbf{a} = (1,0)$ dan $k = -2$ memberi $\|(-2,0)\| = 2$, sedangkan $k\|\mathbf{a}\| = -2$.
4. Persamaan $\|\mathbf{a}+\mathbf{b}\| = \|\mathbf{a}\| + \|\mathbf{b}\|$ berlaku tepat ketika $\mathbf{a}$ dan $\mathbf{b}$ searah, yaitu salah satunya kelipatan non negatif dari yang lain (termasuk jika salah satunya vektor nol). Bukti: kuadratkan kedua ruas,
   $$\|\mathbf{a}+\mathbf{b}\|^2 = \|\mathbf{a}\|^2 + 2\langle\mathbf{a},\mathbf{b}\rangle + \|\mathbf{b}\|^2, \qquad (\|\mathbf{a}\|+\|\mathbf{b}\|)^2 = \|\mathbf{a}\|^2 + 2\|\mathbf{a}\|\|\mathbf{b}\| + \|\mathbf{b}\|^2,$$
   sehingga keduanya sama jika dan hanya jika $\langle\mathbf{a},\mathbf{b}\rangle = \|\mathbf{a}\|\|\mathbf{b}\|$, yaitu $\cos\alpha = 1$ atau $\alpha = 0$.
   Jika berlawanan arah, $\|\mathbf{a}+\mathbf{b}\| = \big|\|\mathbf{a}\| - \|\mathbf{b}\|\big|$. Jika tidak searah maupun berlawanan arah, berlaku ketidaksamaan tegas $\|\mathbf{a}+\mathbf{b}\| < \|\mathbf{a}\| + \|\mathbf{b}\|$.
