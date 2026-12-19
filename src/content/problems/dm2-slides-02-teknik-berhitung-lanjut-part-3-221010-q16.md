---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 16
question_label: "Contoh 6"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 30-32)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Ada berapa cara menyusun 2 (dua) huruf dari huruf ACC jika urutan diperhatikan?

## Hint

Because order matters and letters may repeat, use an exponential generating function: each letter type contributes $\frac{z^0}{0!} + \dots + \frac{z^m}{m!}$, where $m$ is its multiplicity. Take the coefficient of $z^2$ and multiply by $2!$.

## Solution

The word ACC has A once and C twice. For a case where the number of letters taken is limited, use the exponential generating function

$$\left(\frac{z^0}{0!} + \frac{z^1}{1!}\right)\left(\frac{z^0}{0!} + \frac{z^1}{1!} + \frac{z^2}{2!}\right),$$

the first factor for A and the second for C. Expanding,

$$\left(1 + z\right)\left(1 + z + \frac{z^2}{2}\right) = \dots + \frac{z^1 z^1}{1!\,1!} + \dots + \frac{z^0 z^2}{0!\,2!} + \dots$$

so the coefficient of $z^2$ is

$$\frac{1}{1!\,1!} + \frac{1}{0!\,2!} = 1 + \frac{1}{2} = \frac{3}{2}.$$

Multiply by $2!$, the number of letters taken:

$$\frac{3}{2} \cdot 2! = 3.$$

The three arrangements are CC, AC, CA.
