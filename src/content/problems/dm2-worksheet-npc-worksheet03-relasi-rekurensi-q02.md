---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q02"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet03-relasi-rekurensi-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 1-2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, and points is null."
  - "The Rp 1.000 coin and the Rp 1.000 note are treated as one denomination of value 1, so the count is over ordered sequences of values."
  - "The answer a_21 = 47051 was checked by dynamic programming, by brute-force enumeration of ordered compositions, and by generating function coefficients."
---

## Problem

Sebuah vending machine menerima uang koin dan uang kertas.

Pecahan koin yang berlaku adalah: Rp 1.000

Pecahan kertas yang berlaku adalah: Rp 1.000, Rp 2.000, Rp 5.000, Rp 10.000, dan Rp 20.000

a. Temukan relasi rekurensi yang memodelkan jumlah cara pembayaran untuk membeli barang di vending machine seharga n ribu rupiah. Tentukan nilai awal yang diperlukan.

Asumsi: urutan pembayaran diperhatikan. Contoh untuk membayar Rp. 5000, cara membayar 1000+2000+2000 dianggap berbeda dengan 2000+2000+1000

b. Ada berapa cara pembayaran berbeda yang diterima oleh mesin untuk pembayaran barang seharga Rp 21.000? Jelaskan!

## Hint

Count ordered payment sequences by the value of the last coin or note. Because order matters, appending one piece to a shorter sequence gives each longer payment exactly once.

## Solution

Let $a_n$ be the number of ordered payment sequences that total $n$ thousand rupiah. The available values are $1, 2, 5, 10, 20$. The Rp 1.000 coin and the Rp 1.000 note share one denomination because they have the same value. A payment of $n$ ends with one piece of value $d \in \{1,2,5,10,20\}$, and removing it gives a shorter payment totaling $n-d$. Therefore
$$a_n = a_{n-1} + a_{n-2} + a_{n-5} + a_{n-10} + a_{n-20}, \qquad n \ge 1.$$
The initial values are $a_0 = 1$ (the empty payment) and $a_k = 0$ for $k < 0$.

(a) That is the required recurrence, with the initial values above.

(b) Iterating the recurrence gives $a_{21} = 47051$, for example
$$a_{21} = a_{20} + a_{19} + a_{16} + a_{11} + a_1 = 27518 + 16093 + 3219 + 220 + 1 = 47051.$$
Equivalently, the generating function is $A(x) = \dfrac{1}{1 - x - x^2 - x^5 - x^{10} - x^{20}}$, and the coefficient of $x^{21}$ is $47051$.