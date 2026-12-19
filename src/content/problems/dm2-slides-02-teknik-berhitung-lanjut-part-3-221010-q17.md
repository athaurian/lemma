---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 17
question_label: "Contoh 7"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q17.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide stops at the generating function, the coefficient is worked out here."
---
## Problem

Ada berapa cara menyusun 4 (empat) huruf dari huruf SAMBAS jika urutan diperhatikan?

## Hint

Order matters, so use exponential generating functions. SAMBAS has S twice, A twice, M once, B once, giving $(1 + z + \frac{z^2}{2!})^2(1+z)^2$. Take the coefficient of $z^4$ and multiply by $4!$.

## Solution

The multiplicities in SAMBAS are S: 2, A: 2, M: 1, B: 1. For an ordered selection the exponential generating function is

$$\left(\frac{z^0}{0!} + \frac{z^1}{1!} + \frac{z^2}{2!}\right)\left(\frac{z^0}{0!} + \frac{z^1}{1!} + \frac{z^2}{2!}\right)\left(\frac{z^0}{0!} + \frac{z^1}{1!}\right)\left(\frac{z^0}{0!} + \frac{z^1}{1!}\right),$$

that is

$$\left(1 + z + \frac{z^2}{2}\right)^2 (1+z)^2.$$

Now

$$\left(1 + z + \frac{z^2}{2}\right)^2 = 1 + 2z + 2z^2 + z^3 + \frac{z^4}{4}, \qquad (1+z)^2 = 1 + 2z + z^2.$$

The coefficient of $z^4$ in the product is

$$2 \cdot 1 + 1 \cdot 2 + \frac{1}{4} \cdot 1 = \frac{17}{4}.$$

Multiply by $4!$, the number of letters taken:

$$\frac{17}{4} \cdot 4! = \frac{17}{4} \cdot 24 = 102.$$

So there are 102 ordered arrangements.
