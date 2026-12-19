---
id: "dm2-slides-drekuren-1-12-diktat-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 5
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (pp. 3-4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

The Tower of Hanoi adalah sebuah teka-teki yang popular. Diberikan tiga buah pasak pada sebuah papan, sebut Pasak-1, Pasak-2 dan Pasak-3. Pada awalnya, di Pasak-1 terdapat $n$ buah cakram dengan ukuran yang berbeda (tidak ada yang sama), dan tersusun berurut dari ukuran terbesar di paling bawah dan ukuran terkecil di paling atas. Misinya adalah: Dengan memanfaatkan Pasak-2, $n$ buah cakram di Pasak-1 tersebut ingin dipindahkan satu per satu ke Pasak-3 dengan susunan seperti semula, dengan syarat bahwa setiap saat di masing-masing pasak tidak boleh ada cakram berukuran lebih besar berada di atas cakram berukuran lebih kecil. Pertanyaannya adalah berapa langkah yang dibutuhkan agar misi ini tercapai?

## Hint

Move the $n-1$ smaller disks aside, move the largest disk once, then move the $n-1$ smaller disks back.

## Solution

Let $x_n$ be the number of moves needed to transfer $n$ disks. For $n = 1$, $x_1 = 1$.

For $n \ge 2$, in any transfer the largest disk must leave Pasak-1 exactly once. Before that move the $n-1$ smaller disks must all be stacked on Pasak-2, which takes at least $x_{n-1}$ moves, and after it they must be moved from Pasak-2 onto Pasak-3, which again takes at least $x_{n-1}$ moves. Hence $x_n \ge 2x_{n-1} + 1$, and the strategy that performs exactly these three phases achieves it:

$$x_n = 2x_{n-1} + 1 \quad \text{untuk } n \ge 2. \qquad (5)$$

Unrolling (5) gives

$$x_n = 2x_{n-1} + 1 = 2^2x_{n-2} + 2 + 1 = 2^3x_{n-3} + 2^2 + 2 + 1 = \cdots = 2^{n-1}x_1 + 2^{n-2} + \cdots + 2^2 + 2 + 1.$$

Since $x_1 = 1$,

$$x_n = 2^{n-1} + 2^{n-2} + \cdots + 2^2 + 2 + 1 = 2^n - 1.$$

So the mission requires $x_n = 2^n - 1$ moves.
