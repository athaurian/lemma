---
id: "calc2-npc-lp-04-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 4: Barisan dan Deret Tak Hingga (Kalkulus 2)"
paper_slug: "calc2-npc-lp-04"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-04-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP04 - Barisan dan Deret Tak Hingga.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Bagian A - Infinite Sequence. Periksa apakah barisan berikut konvergen atau divergen.

$$\frac{9}{2},\ \frac{27}{4},\ \frac{81}{8},\ \frac{243}{16},\ \cdots$$

## Hint

Divide consecutive terms to find the common ratio.

## Solution

The first term is $a_1 = \frac{9}{2}$, and the ratios of consecutive terms are

$$\frac{27/4}{9/2} = \frac{27}{4}\cdot\frac{2}{9} = \frac{3}{2}, \qquad \frac{81/8}{27/4} = \frac{81}{8}\cdot\frac{4}{27} = \frac{3}{2}.$$

So the sequence is geometric, $a_n = \frac{9}{2}\left(\frac{3}{2}\right)^{n-1}$. Because the ratio satisfies $\left|\frac{3}{2}\right| > 1$, the terms grow without bound as $n \to \infty$. Hence the sequence is $\boxed{\text{divergen}}$ (menuju tak hingga).
