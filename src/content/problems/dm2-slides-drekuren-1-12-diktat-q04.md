---
id: "dm2-slides-drekuren-1-12-diktat-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 4
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Pada sebuah pulau yang tidak ada kelinci, ditempatkan sepasang kelinci jantan dan betina. Berdasarkan hukum alam, setiap pasang kelinci setelah mereka berumur 2 bulan akan 'memproduksi' sepasang kelinci jantan dan betina lagi setiap bulan. Jika tidak ada kelinci yang mati, ingin diketahui berapa jumlah pasangan kelinci pada pulau itu setelah $n$ bulan ditempatkan pasangan pertama.

## Hint

Split the pairs of each month into newborn, young, and productive pairs. Every productive pair creates exactly one new pair, and a pair becomes productive two months after it is born.

## Solution

Let $x_n$ be the number of pairs in month $n$, split into

- $b_n$ newborn pairs
- $y_n$ young pairs (one month old)
- $p_n$ productive pairs (at least two months old)

Then $x_n = b_n + y_n + p_n$. Each productive pair produces exactly one newborn pair, which gives $b_n = p_n$ and $x_n = y_n + 2p_n$. Every pair alive in month $n-1$ is either young or productive in month $n$, so $y_n + p_n = x_{n-1}$. A pair is productive exactly two months after it is born, giving $p_n = x_{n-2}$ (no pair is ever removed). Therefore

$$x_n = x_{n-2} + x_{n-1} \quad \text{untuk } n \ge 3 \qquad (4)$$

with initial conditions $x_1 = 1$ and $x_2 = 1$.

The table below is Tabel-1 of the source, for months 1 to 11:

| Bulan ke-$n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pasangan baru $b_n$ | 1 | 0 | 1 | 1 | 2 | 3 | 5 | 8 | 13 | 21 | 34 |
| Pasangan muda $y_n$ | 0 | 1 | 0 | 1 | 1 | 2 | 3 | 5 | 8 | 13 | 21 |
| Pasangan produksi $p_n$ | 0 | 0 | 1 | 1 | 2 | 3 | 5 | 8 | 13 | 21 | 34 |
| Total pasangan $x_n$ | 1 | 1 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 | 89 |

The sequence $x_n$ is the Fibonacci sequence $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, \ldots$
