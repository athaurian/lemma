---
id: "dm2-postclass-quiz-04-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Kerinci (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-kerinci"
question_number: 1
question_label: "1K"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Kerinci-contoh_solusi.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Sebuah vending machine hanya menerima pecahan uang 2 dolar, 5 dolar, dan 10 dolar. Dalam satu waktu, hanya satu pecahan uang yang bisa dimasukkan ke dalam mesin. Untuk memperkirakan kompleksitas mesin memroses uang yang diterima, perancang mesin membutuhkan informasi ada berapa cara pembayaran untuk barang seharga $n$ dolar.

Bantulah perancang mesin memodelkan persoalan ini dengan relasi rekurensi jika urutan pembayaran uang diperhitungkan (misalnya membayar 2 dolar kemudian 5 dolar berbeda dengan membayar 5 dolar kemudian 2 dolar).

Tulislah persamaan relasi rekurensi, untuk $n$ berapa relasi rekurensi berlaku, dan tentukan syarat awal dengan lengkap.

## Hint

Let $a_n$ be the number of ordered payment sequences totaling $n$ dollars. Condition on the last note inserted, and compute $a_0$ through $a_9$ by direct enumeration.

## Solution

Let $a_n$ be the number of ordered sequences of 2, 5, and 10 dollar notes whose values sum to $n$. Every nonempty payment ends with one note, so removing that last note gives a payment of $n-2$, $n-5$ or $n-10$ dollars. Hence

$$a_n = a_{n-2} + a_{n-5} + a_{n-10} \quad \text{for } n \ge 10.$$

The first ten values are counted directly:

- $a_0 = 1$: the empty payment.
- $a_1 = 0$: no combination of 2, 5, and 10 pays 1.
- $a_2 = 1$: $2$.
- $a_3 = 0$.
- $a_4 = 1$: $2+2$.
- $a_5 = 1$: $5$.
- $a_6 = 1$: $2+2+2$.
- $a_7 = 2$: $2+5$ and $5+2$.
- $a_8 = 1$: $2+2+2+2$.
- $a_9 = 3$: $2+2+5$, $2+5+2$ and $5+2+2$.

The recurrence is stated for $n \ge 10$ because all three earlier indices must be nonnegative, and the three cases (last note 2, 5 or 10) partition the payments. A Python enumeration of the payment counts confirms the ten initial values and the recurrence from $n = 10$ onward.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

- $a_n = a_{n-2} + a_{n-5} + a_{n-10}$ untuk $n \ge 10$
- Syarat awal: $a_0 = 1$, $a_1 = 0$, $a_2 = 1$, $a_3 = 0$, $a_4 = 1$, $a_5 = 1$, $a_6 = 1$, $a_7 = 2$, $a_8 = 1$, $a_9 = 3$
