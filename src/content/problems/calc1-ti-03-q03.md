---
id: "calc1-ti-03-q03"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Tugas Individu 3 Kalkulus 1"
paper_slug: "calc1-ti-03"
question_number: 3
question_label: "3"
points: 8
language: "id"
topics:
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/assignments/ti_03.pdf (p. 2)"
rubric_files:
  - "calc_01/assignments/solutions/solusi_rubrik_tugas_individu_3.pdf (p. 4-5)"
has_diagram: false
has_illegible: false
---

## Problem

Diketahui percepatan suatu benda pada waktu $t$ adalah

$$a(t) = 6t^2 - 8t + 3$$

Pada saat $t = 0$, benda berada pada posisi $s(0) = 4$ meter dan memiliki kecepatan awal $v(0) = -2$ m/s.

a. Tentukan fungsi kecepatan $v(t)$ dan fungsi posisi $s(t)$ benda tersebut.

b. Tentukan posisi benda saat $t = 2$ s.

## Hint

Acceleration is the derivative of velocity and velocity is the derivative of position, so integrate $a(t)$ and use $v(0)$ for the first constant, then integrate $v(t)$ and use $s(0)$ for the second.

## Solution

**a.** Since $a(t) = v'(t)$,

$$v(t) = \int (6t^2 - 8t + 3)\,dt = 2t^3 - 4t^2 + 3t + C_1.$$

The initial condition $v(0) = -2$ forces $C_1 = -2$, so

$$v(t) = \boxed{2t^3 - 4t^2 + 3t - 2}.$$

Since $v(t) = s'(t)$,

$$s(t) = \int (2t^3 - 4t^2 + 3t - 2)\,dt = \frac{1}{2}t^4 - \frac{4}{3}t^3 + \frac{3}{2}t^2 - 2t + C_2.$$

The initial condition $s(0) = 4$ forces $C_2 = 4$, so

$$s(t) = \boxed{\frac{1}{2}t^4 - \frac{4}{3}t^3 + \frac{3}{2}t^2 - 2t + 4}.$$

**b.** At $t = 2$,

$$s(2) = \frac{1}{2}(16) - \frac{4}{3}(8) + \frac{3}{2}(4) - 4 + 4 = 8 - \frac{32}{3} + 6 = \boxed{\frac{10}{3}}\ \text{meter}.$$

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- a. Mencari fungsi kecepatan. Percepatan adalah turunan dari kecepatan $a(t) = v'(t)$, sehingga $v(t) = \int a(t)\,dt = \int(6t^2 - 8t + 3)\,dt = 2t^3 - 4t^2 + 3t + C_1$
- Gunakan syarat awal $v(0) = -2$ m/s: $v(0) = 2t^3 - 4t^2 + 3t + C_1 = -2$, maka $C_1 = -2$. Jadi $v(t) = 2t^3 - 4t^2 + 3t - 2$
- Mencari fungsi posisi. Kecepatan adalah turunan dari posisi $v(t) = s'(t)$, sehingga $s(t) = \int v(t)\,dt = \int(2t^3 - 4t^2 + 3t - 2)\,dt = \frac{1}{2}t^4 - \frac{4}{3}t^3 + \frac{3}{2}t^2 - 2t + C_2$
- Gunakan syarat awal $s(0) = 4$: $s(0) = C_2 = 4$, maka $C_2 = 4$. Jadi $s(t) = \frac{1}{2}t^4 - \frac{4}{3}t^3 + \frac{3}{2}t^2 - 2t + 4$
- b. Posisi benda saat $t = 2$: $s(2) = \frac{1}{2}(2)^4 - \frac{4}{3}(2)^3 + \frac{3}{2}(2)^2 - 2(2) + 4 = \frac{1}{2}(16) - \frac{4}{3}(8) + \frac{3}{2}(4) - 4 + 4 = 8 - \frac{32}{3} + 6 - 4 + 4 = \frac{10}{3}$ meter

Grading breakdown (verbatim, Indonesian):

- a. Mengintegralkan $a(t)$ menjadi $v(t)$ dengan tepat (Nilai max 2)
- a. Menggunakan $v(0) = -2$ untuk memperoleh $C$ dengan tepat (Nilai max 1)
- a. Mengintegralkan $v(t)$ menjadi $s(t)$ dengan tepat (Nilai max 2)
- a. Menggunakan $s(0)$ untuk memperoleh $C$ dengan tepat (Nilai max 1)
- b. Mensubtitusikan $t = 2$ ke $s(t)$ dengan tepat (Nilai max 2). Jika $s(t)$ bagian a salah, tetapi perhitungan menjadi $s(2)$ benar, tetap berikan full poin
- **Total: 8**
