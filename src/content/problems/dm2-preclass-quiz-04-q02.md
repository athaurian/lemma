---
id: "dm2-preclass-quiz-04-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 04 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-04"
question_number: 2
question_label: "2"
points: 37.5
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "0"
  - "0"
  - "1"
  - "4"
  - "n-1"
  - "b"
  - "n-1"
  - "b"
  - "n-2"
  - "2"
  - "-1"
  - "2^(n-2)"
  - "0"
  - "0"
  - "57"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 04_ Attempt review.pdf (pp. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (37.50/37.50). The question spans pages 4 and 5."
  - "Mathematical expressions are drawn as glyphs without a Unicode mapping and are absent from the text layer. They were transcribed from page renders, including a 300-DPI crop of the recurrence line."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tentukan banyaknya cara untuk menyusun $n$ buah string biner {0,1} sedemikian hingga string yang terbentuk **mengandung substring "01"**. Tentukan relasi rekurensi yang sesuai dengan kondisi ini dengan mengikuti langkah-langkah berikut.

**Definisi 1:** $a_n$ menyatakan banyaknya string biner sepanjang $n$ yang mengandung "01".

**Lengkapi beberapa contoh kecil berikut.**

- Banyaknya string biner sepanjang 0 yang mengandung "01" adalah [Blank] buah.
- Banyaknya string biner sepanjang 1 yang mengandung "01" adalah [Blank] buah.
- Banyaknya string biner sepanjang 2 yang mengandung "01" adalah [Blank] buah.
- Banyaknya string biner sepanjang 3 yang mengandung "01" adalah [Blank] buah.

Misalkan untuk menentukan relasi rekurensi yang sesuai dengan deskripsi soal, diidentifikasi beberapa kasus sebagai berikut.

**Kasus 1: string biner diawali "1" (1________)**

- Digit sisanya dapat diisi dengan string biner sepanjang [Blank] yang mengandung substring "01"
- Sehingga mengikuti Definisi 1, banyaknya cara untuk menyusun string biner yang memenuhi deskripsi soal dan Kasus 1, adalah sebanyak [Blank] cara. (Pilih huruf sesuai opsi yang tepat dari pilihan-pilihan berikut)

  a. $a_n$ b. $a_{n-1}$ c. $a_{n-2}$

**Kasus 2: string biner diawali "0" (0________)**

- Digit sisanya dapat diisi dengan string biner sepanjang [Blank] yang mengandung substring "01"
- Mengikuti Definisi 1, banyaknya cara untuk menyusun string biner yang memenuhi deskripsi soal dan Kasus 2, adalah sebanyak [Blank] cara. (Pilih huruf sesuai opsi yang tepat dari pilihan-pilihan berikut)

  a. $a_n$ b. $a_{n-1}$ c. $a_{n-2}$

**Kasus 3: string biner diawali "01" (01________)**

- Digit sisanya dapat diisi dengan string biner sepanjang [Blank] yang tidak mengandung substring "01"
- Identifikasi banyaknya string biner yang mengandung substring "01" dan diawali "01" ini

Maka dapat disimpulkan relasi rekurensi untuk menyatakan banyaknya string biner sepanjang $n$ yang mengandung substring "01" adalah penjumlahan dari penyelesaian Kasus 1, Kasus 2, dan Kasus 3 menjadi sebagai berikut:

$a_n =$ [Blank] $a_{n-1} +$ [Blank] $a_{n-2} +$ [Blank]

(Jika Anda perlu menuliskan persamaan, ikuti format penulisan persamaan berikut: a_(n-x), b^(n-x), ca_(n-x), dan tidak ada spasi. Contoh: a_(n-1)+3a_(n-2)+3^(n-1)-12)

dengan syarat awal $a_0 =$ [Blank], $a_1 =$ [Blank]

Sehingga berdasarkan relasi rekurensi yang telah didefinisikan, banyaknya bit string panjang 6 yang mengandung substring "01" adalah sebanyak [Blank]

## Hint

Count the complement. A binary string avoids "01" exactly when it consists of a block of 1s followed by a block of 0s, that is, $1^j0^{n-j}$. Exactly $n+1$ strings have that form, which means $a_n = 2^n - (n+1)$. Expand both terms one step to reach the recurrence.

## Solution

Let $a_n$ be the number of binary strings of length $n$ containing "01".

A string avoids "01" exactly when no 0 is followed later by a 1, which forces a block of 1s followed by a block of 0s: $1^j 0^{n-j}$ with $0 \le j \le n$. Exactly $n+1$ strings have this form, which gives

$$a_n = 2^n - (n+1).$$

This gives $a_0 = 0$ and $a_1 = 0$ for the empty and one-character strings. At other lengths: $a_2 = 1$, $a_3 = 4$, and $a_6 = 57$.

For the recurrence, use $a_{n-1} = 2^{n-1} - n$ and $a_{n-2} = 2^{n-2} - (n-1)$:

$$2a_{n-1} - a_{n-2} + 2^{n-2} = 2^n - 2n - 2^{n-2} + n - 1 + 2^{n-2} = 2^n - n - 1 = a_n.$$

The case split in the question leads to the same identity. Strings starting with "1" whose remainder contains "01" contribute $a_{n-1}$, strings starting with "0" whose remainder contains "01" contribute another $a_{n-1}$, and strings starting with "01" contribute $2^{n-2}$. The last group was partly counted in the second: it overlaps it exactly when the part after "01" still contains "01", which happens $a_{n-2}$ times. Therefore

$$a_n = 2a_{n-1} - a_{n-2} + 2^{n-2},$$

with $a_0 = a_1 = 0$.

## Rubric Notes

Point weight printed in the source: 37.50, attempt scored 37.50/37.50 (Question 2, state Correct).

Official accepted values (every blank marked correct in the review, in reading order):

| Blank | Official value |
| --- | --- |
| Panjang 0 | 0 |
| Panjang 1 | 0 |
| Panjang 2 | 1 |
| Panjang 3 | 4 |
| Kasus 1: panjang sisa | n-1 |
| Kasus 1: pilihan | b ($a_{n-1}$) |
| Kasus 2: panjang sisa | n-1 |
| Kasus 2: pilihan | b ($a_{n-1}$) |
| Kasus 3: panjang sisa | n-2 |
| Koefisien $a_{n-1}$ | 2 |
| Koefisien $a_{n-2}$ | -1 |
| Suku ketiga | 2^(n-2) |
| $a_0$ | 0 |
| $a_1$ | 0 |
| Panjang 6 | 57 |

All values were re-checked with Python: the closed form $2^n-(n+1)$ gives 0, 0, 1, 4 and 57, and it satisfies $a_n = 2a_{n-1} - a_{n-2} + 2^{n-2}$ with $a_0 = a_1 = 0$.