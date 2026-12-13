---
id: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Latihan Permutasi dan Kombinasi (Worksheet Discrete Mathematics 1)"
paper_slug: "dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi"
question_number: 1
question_label: "1a-d"
points: null
language: "id"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-worksheet-file-5-latihan-permutasi-dan-kombinasi-q01.py"
source_files:
  - "md_01/worksheets/5_latihan_permutasi_dan_kombinasi.pdf (pp. 2-4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet works out parts b and d on pages 3-4 and leaves parts a and c as self-practice (printed note: Kerjakan soal a) dan c) sebagai latihan sendiri). All four parts are solved here."
  - "No rubric or answer key exists for this worksheet. The answers are checked by brute force in the verification script."
  - "The worksheet prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Tujuh orang mahasiswa/i Fasilkom UI menghadiri sebuah seminar. Aldi, Mayang, dan Syukri dari program studi Ilmu Komputer, serta Fajri, Jessica, Michelle, dan Yusuf dari program studi Sistem Informasi.

Tersedia 7 buah kursi pada satu baris.

a) Ada berapa cara mereka menempati 7 kursi itu?

b) Jika mahasiswi ingin duduk berturutan, ada berapa cara ketujuh peserta seminar menempati kursi yang tersedia?

c) Jika mahasiswa Sistem Informasi ingin duduk berturutan dan demikian juga mahasiswa Ilmu Komputer, ada berapa cara mereka menempati kursi-kursi itu?

d) Jika ketujuh peserta seminar duduk selang seling berdasarkan program studi, ada berapa cara mereka menempati kursi-kursi itu?

Kerjakan soal a) dan c) sebagai latihan sendiri

## Hint

For parts b and c, glue each group that must sit together into one block, permute the blocks, then permute inside each block. For part d, the group sizes force a single alternation pattern.

## Solution

There are 3 Ilmu Komputer students (Aldi, Mayang, Syukri) and 4 Sistem Informasi students (Fajri, Jessica, Michelle, Yusuf). The 3 mahasiswi are Mayang, Jessica and Michelle, and the 4 mahasiswa are Aldi, Syukri, Fajri and Yusuf.

**Part a.** Every ordering of the 7 people into the 7 seats is a permutation, so there are $7! = \boxed{5040}$ ways.

**Part b.** Glue the 3 mahasiswi into one block. The block and the 4 mahasiswa form 5 units, which can be arranged in $5!$ ways, and the 3 women can be ordered inside the block in $3!$ ways. This gives $5! \cdot 3! = 120 \cdot 6 = \boxed{720}$ seatings. The worksheet writes $5 \times P(3) \times P(4) = 5 \times 6 \times 24 = 720$, where $P(k)$ denotes $k!$: 5 gaps for the block among the 4 men, $3!$ orders of the women and $4!$ orders of the men.

**Part c.** Now there are two blocks. Order the blocks in $2!$ ways, the 4 Sistem Informasi students inside their block in $4!$ ways and the 3 Ilmu Komputer students inside theirs in $3!$ ways: $2! \cdot 4! \cdot 3! = 2 \cdot 24 \cdot 6 = \boxed{288}$.

**Part d.** An alternating row uses 4 seats of one program and 3 of the other. Since Sistem Informasi has 4 students and Ilmu Komputer has 3, the only possible pattern is SI-IK-SI-IK-SI-IK-SI. Fill it with $4!$ orders of the Sistem Informasi students and $3!$ orders of the Ilmu Komputer students: $4! \cdot 3! = 24 \cdot 6 = \boxed{144}$. The worksheet states $P(3) \times P(4) = 6 \times 24 = 144$.

All four counts are confirmed by brute force in the verification script.
