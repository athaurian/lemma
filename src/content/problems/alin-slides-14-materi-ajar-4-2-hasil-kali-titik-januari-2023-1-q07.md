---
id: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Hasil Kali Titik dan Proyeksi Ortogonal (Materi Ajar 4_2, Jan 2023)"
paper_slug: "alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1"
question_number: 7
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/14_Materi Ajar 4_2 Hasil Kali Titik Januari 2023 (1).pdf (p. 10)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the Hasil Kali Titik deck. No rubric or answer key exists, but the slide prints short answers, quoted in the solution."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 3. Hitung $\mathbf{a}\cdot\mathbf{b}$ untuk setiap gambar berikut.

a. ![Dua vektor berpangkal sama: a mendatar dengan |a| = 5 dan b miring ke atas dengan |b| = 7, membentuk sudut lancip alpha.](/diagrams/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q07-fig1.svg)

b. ![Vektor a tegak ke atas dengan |a| = 8 dan vektor b mendatar dengan |b| = 8, saling tegak lurus dengan sudut alpha ditandai siku-siku.](/diagrams/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q07-fig2.svg)

c. ![Dua vektor berpangkal sama: a mendatar dengan |a| = 5 dan b miring ke kiri atas dengan |b| = 7, membentuk sudut tumpul alpha.](/diagrams/alin-slides-14-materi-ajar-4-2-hasil-kali-titik-januari-2023-1-q07-fig3.svg)

Lengkapi.

d. Jika dua vektor berimpit, maka hasil kali titiknya ..................

e. Jika salah satu vektor adalah nol, maka hasil kali titiknya ..................

## Hint

For each picture use $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\alpha$, reading the two lengths and the size of the angle from the drawing.

## Solution

a. $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\alpha = 5\cdot 7\cos\alpha = 35\cos\alpha$. The slide prints "Jawab: 35 x cosα".

b. The angle is a right angle, so $\cos\alpha = \cos 90^\circ = 0$ and $\mathbf{a}\cdot\mathbf{b} = 8\cdot 8\cdot 0 = 0$. The slide prints "Jawab: 64x0=0".

c. Here $\alpha$ is obtuse, and $\cos\alpha = -\cos(\pi-\alpha)$, so $\mathbf{a}\cdot\mathbf{b} = 5\cdot 7\cos\alpha = -35\cos(\pi-\alpha)$. The slide prints "Jawab: -35 x cos(π-α)".

d. If the two vectors point in the same direction, $\alpha = 0$ and $\cos\alpha = 1$, which gives $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|$, the product of their lengths. The slide prints "Jawab: hasil kali panjangnya".

e. If one vector is the zero vector, the product is $0$. The slide prints "Jawab: 0".
