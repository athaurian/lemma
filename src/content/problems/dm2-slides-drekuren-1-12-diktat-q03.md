---
id: "dm2-slides-drekuren-1-12-diktat-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 3
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
  - "The answer is expressed as a multiple of the initial deposit, which is all the data the source gives."
---

## Problem

Berapa jumlah uang seorang nasabah setelah 20 tahun menabung di sebuah bank, apabila ia menabung secara bunga berbunga (capitalized) selama 20 tahun dengan bunga tabungan 7% setahun dan tidak pernah berubah?

## Hint

Let $x_n$ be the balance after $n$ years. Each year the bank multiplies the balance by the same factor.

## Solution

Let $x_0$ be the amount deposited and $x_n$ the balance after $n$ years. Each year the interest added is $0.07x_{n-1}$, so

$$x_n = x_{n-1} + 0.07x_{n-1} = 1.07x_{n-1} \quad \text{untuk } n \ge 1. \qquad (3)$$

Iterating (3),

$$x_1 = 1.07x_0, \qquad x_2 = 1.07x_1 = (1.07)^2x_0, \qquad x_3 = 1.07x_2 = (1.07)^3x_0,$$

and in general $x_n = (1.07)^n x_0$ (a one-line induction on $n$). After 20 years,

$$x_{20} = (1.07)^{20}x_0 \approx 3.8697\,x_0.$$

So the balance is about $3.87$ times the initial deposit, that is, the deposit has grown by roughly $287\%$.
