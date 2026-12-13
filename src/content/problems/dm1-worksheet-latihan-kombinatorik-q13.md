---
id: "dm1-worksheet-latihan-kombinatorik-q13"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Kombinatorik (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-latihan-kombinatorik"
question_number: 13
question_label: "13a-b"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-latihan-kombinatorik-q13.py"
source_files:
  - "md_01/worksheets/latihan_kombinatorik.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Part b is read as one contiguous block formed by the 2 rock and 4 pop CDs. The alternative reading, a rock block and a pop block that may be separated, would give $8! \\cdot 2! \\cdot 4! = 1935360$."
---

## Problem

Ani baru saja membeli 12 CD musik dengan 6 genre pop, 3 jazz, dan 3 rock. Masing-masing CD memiliki judul yang berbeda. Ia ingin menyusun 12 CD tersebut ke dalam suatu kotak secara mendatar. Berapa banyak cara penyusunan, jika:

a. Penyusunan CD bebas, tanpa ada syarat.

b. Dengan memperhatikan judul CD, 2 CD rock dan 4 CD pop disusun bersebelahan, sedangkan sisanya bebas.

## Hint

All CDs are distinct, so part a is a plain permutation. For part b, glue the adjacent CDs into one block and count the block together with the remaining CDs, then count the internal order of the block.

## Solution

**Part a.** The 12 CDs are all distinct, so the number of orders is

$$12! = \boxed{479001600}.$$

**Part b.** The 2 rock and 4 pop CDs form one block of 6 CDs. Together with the remaining 6 CDs the block behaves as a single unit, which gives 7 units to order, and the 6 CDs inside the block can be ordered in $6!$ ways. The total is

$$7! \cdot 6! = 5040 \cdot 720 = \boxed{3628800}.$$
