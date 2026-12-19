---
id: "dm2-preclass-quiz-01-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 01 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-01"
question_number: 5
question_label: "5"
points: 35
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 01_ Attempt review.pdf (pp. 6-7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (35.00/35.00). The question spans pages 6 and 7."
  - "Moodle multianswer with 33 fill-ins along an exponentiation-by-squaring trace. correct_choice is null because an unlabeled 33-value array would be meaningless; the official value of every blank is tabulated in Rubric Notes."
  - "The labels x = and power = are Moodle MathJax figures recovered from the PDF structure tree alt text."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Anda diminta untuk menghitung $13^{709} \bmod 38$ menggunakan algoritma pemangkatan modular dengan melengkapi proses eksekusi algoritma tersebut.

Andaikan:

$b = 13$ adalah basis, $n = 709$ adalah eksponen, dan $m = 38$ adalah modulus.

Kemudian, andaikan variable $x$ dipakai untuk menyimpan hasil akhir penghitungan.

Inisialisasi:

- Eksponen $n$ bernilai 709 yang nilai binernya adalah [Blank]
- Nilai awal variabel $x =$ [Blank] dan $power = 13 \bmod 38 =$ [Blank]

Eksekusi loop:

- Bit ke-0 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-1 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-2 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-3 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-4 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-5 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-6 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-7 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-8 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank] dan $power =$ [Blank].
- Bit ke-9 (dari kanan) dari $n$ adalah [Blank]. Maka, $x =$ [Blank].

Jadi, $13^{709} \bmod 38 =$ [Blank]

## Hint

This is right-to-left binary exponentiation. The variable $power$ stores $13^{2^k} \bmod 38$. Whenever bit $k$ of $709$ is 1, multiply $x$ by $power$ and reduce modulo 38, then square $power$ and reduce again for the next bit.

## Solution

The invariant is that after processing bits $0$ to $k-1$, the variable $x$ equals $13^{r} \bmod 38$ where $r$ is the number formed by those bits, and $power = 13^{2^k} \bmod 38$.

First write the exponent in binary: $709 = 512 + 128 + 64 + 4 + 1 = (1011000101)_2$, so the bits from the right are $1, 0, 1, 0, 0, 0, 1, 1, 0, 1$.

Start with $x = 1$ and $power = 13 \bmod 38 = 13$. For each bit $k$, if the bit is 1 set $x \leftarrow x \cdot power \bmod 38$, then (except after the last bit) set $power \leftarrow power^2 \bmod 38$. Two representative steps:

- $k = 0$, bit $1$: $x = 1 \cdot 13 = 13$ and $power = 13^2 = 169 = 4 \cdot 38 + 17 \equiv 17$.
- $k = 2$, bit $1$: $x = 13 \cdot 23 = 299 = 7 \cdot 38 + 33 \equiv 33$ and $power = 23^2 = 529 = 13 \cdot 38 + 35 \equiv 35$.

The complete trace:

| Bit ke- | Nilai bit | $x$ setelah | $power$ setelah |
| --- | --- | --- | --- |
| 0 | 1 | 13 | 17 |
| 1 | 0 | 13 | 23 |
| 2 | 1 | 33 | 35 |
| 3 | 0 | 33 | 9 |
| 4 | 0 | 33 | 5 |
| 5 | 0 | 33 | 25 |
| 6 | 1 | 27 | 17 |
| 7 | 1 | 3 | 23 |
| 8 | 0 | 3 | 35 |
| 9 | 1 | 29 | (loop ends) |

Hence $13^{709} \bmod 38 = \boxed{29}$, which agrees with Python's `pow(13, 709, 38)`.

## Rubric Notes

Point weight printed in the source: 35.00, attempt scored 35.00/35.00 (Question 5, state Correct).

Official accepted values (every blank marked correct in the review):

| Baris | Nilai yang diterima |
| --- | --- |
| Nilai biner dari $n = 709$ | 1011000101 |
| $x$ awal | 1 |
| $power = 13 \bmod 38$ awal | 13 |
| Bit ke-0: bit, $x$, $power$ | 1, 13, 17 |
| Bit ke-1: bit, $x$, $power$ | 0, 13, 23 |
| Bit ke-2: bit, $x$, $power$ | 1, 33, 35 |
| Bit ke-3: bit, $x$, $power$ | 0, 33, 9 |
| Bit ke-4: bit, $x$, $power$ | 0, 33, 5 |
| Bit ke-5: bit, $x$, $power$ | 0, 33, 25 |
| Bit ke-6: bit, $x$, $power$ | 1, 27, 17 |
| Bit ke-7: bit, $x$, $power$ | 1, 3, 23 |
| Bit ke-8: bit, $x$, $power$ | 0, 3, 35 |
| Bit ke-9: bit, $x$ | 1, 29 |
| $13^{709} \bmod 38$ | 29 |

The whole trace was re-checked with Python by simulating the algorithm, and the final value matches `pow(13, 709, 38)`.
