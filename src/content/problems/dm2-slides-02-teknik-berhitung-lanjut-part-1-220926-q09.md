---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 9
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Contoh 3, Tower of Hanoi, answer on slide 20). The deck prints no academic year, term, or point weights."
  - "Slide 20 expands 2^2(2a_{n-3}+1)+2+1 as 2^3 a_{n-2}+... where a_{n-3} is meant. The final answer 2^n - 1 is correct."
---

## Problem

Berapa banyak langkah yang dibutuhkan untuk memindahkan semua piringan dari tiang (peg) 1 ke tiang 3 sedemikian sehingga piringan yang lebih besar selalu berada di bawah piringan yang lebih kecil?

## Hint

Move the top $n-1$ disks out of the way, move the largest disk, then move the $n-1$ disks back.

## Solution

Let $a_n$ be the number of moves needed to move $n$ disks from one peg to another. The recursive strategy is:

1. Move the top $n-1$ disks from peg 1 to peg 2, which takes $a_{n-1}$ moves.
2. Move the remaining disk from peg 1 to peg 3, which takes 1 move.
3. Move the $n-1$ disks from peg 2 to peg 3, which takes $a_{n-1}$ moves.

This is also optimal: before the largest disk is moved, the $n-1$ smaller disks must all be on the third peg, which requires at least $a_{n-1}$ moves, and afterwards the same $n-1$ disks must be moved onto it, another $a_{n-1}$ moves. Hence
$$a_n = 2a_{n-1} + 1, \qquad a_1 = 1.$$
Iterating,
$$a_n = 2^{n-1}a_1 + 2^{n-2} + \cdots + 2 + 1 = 2^{n-1} + 2^{n-2} + \cdots + 2 + 1 = \boxed{2^n - 1}.$$