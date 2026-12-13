---
id: "dm1-worksheet-latihan-kombinatorik-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 2
question_label: "2a-b"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q02.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Terdapat 30 buku dengan judul berbeda yang terbagi ke dalam tiga kategori: 12 kategori A, 10 kategori B, dan 8 kategori C

a. Berapa banyak cara menyusun 30 buku ke dalam satu baris dengan mengelompokkannya berdasarkan kategori buku (misal terurut kategori A,B,C dst)

b. Ada berapa banyak cara memilih 6 buku dan menyusunnya ke dalam satu baris?

## Hint

For part a, first order the three category blocks and then order the books inside each block. For part b, choose the six books before arranging them.

## Solution

**Part a.** The three category blocks can appear in any of $3!$ orders. Inside the blocks the books are all distinct, so the 12 category A books can be ordered in $12!$ ways, the 10 category B books in $10!$ ways, and the 8 category C books in $8!$ ways. The total is

$$3! \cdot 12! \cdot 10! \cdot 8! = \boxed{420505587390873600000}.$$

**Part b.** Choose 6 of the 30 distinct books and then order the chosen books,

$$\binom{30}{6} \cdot 6! = P(30,6) = 30 \cdot 29 \cdot 28 \cdot 27 \cdot 26 \cdot 25 = \boxed{427518000}.$$
