---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 7
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Contoh 1, answer on slides 14-15). The deck prints no academic year, term, or point weights."
  - "The slide's model line for the second recurrence was garbled in the text layer and reads x_n = 1,05x_{n-1}, matching the plain text and the span dump."
---

## Problem

Berapa jumlah uang yang diperoleh seorang nasabah bank yang mendepositokan 10 juta uangnya selama 10 tahun dengan hasil bagi 5% per tahun?

## Hint

Same compound-interest model as any annual percentage growth: multiply the previous balance by 1.05 each year.

## Solution

Let $x_n$ be the balance after $n$ years and $x_0 = 10$ juta. With 5% annual growth,
$$x_n = x_{n-1} + 0.05x_{n-1} = 1.05x_{n-1},$$
so by iteration $x_n = (1.05)^n x_0$, and after 10 years
$$x_{10} = (1.05)^{10} \cdot 10\ \text{juta} \approx 16.2889\ \text{juta rupiah}.$$