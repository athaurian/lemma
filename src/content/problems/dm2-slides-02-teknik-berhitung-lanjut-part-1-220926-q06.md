---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 6
question_label: "Slide 10"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Motivation slide example, extracted because it states a concrete task. The deck prints no academic year, term, or point weights."
  - "The slide gives no answer. The solution here models the deposit as a recurrence and evaluates it."
---

## Problem

Jika seorang nasabah mendepositokan uangnya sebesar 100 juta di awal dengan profit sharing sebesar 7% setiap tahunnya maka berapakah jumlah uangnya setelah 20 tahun?

## Hint

Model the balance as a recurrence: each year the previous balance grows by 7%.

## Solution

Let $x_n$ be the balance after $n$ years, with $x_0 = 100$ juta. Each year,
$$x_n = x_{n-1} + 0.07x_{n-1} = 1.07x_{n-1}.$$
Iterating,
$$x_n = (1.07)^n x_0,$$
so after 20 years
$$x_{20} = (1.07)^{20} \cdot 100\ \text{juta} \approx 386.97\ \text{juta rupiah}.$$