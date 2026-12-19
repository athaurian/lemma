---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 3)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-3-221010"
question_number: 13
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-3-221010-q13.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 3) 221010.pdf (p. 23-24)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide stops at the generating function, the coefficient is worked out here."
---
## Problem

Berapa cara mengambil 3 huruf dari kata SAMBAS jika urutan huruf tidak diperhatikan?

## Hint

The word has four letter types with limited multiplicities: S and A appear twice, M and B once. If $x_S, x_A, x_M, x_B$ count the letters taken of each type, then $x_S + x_A + x_M + x_B = 3$, and each type contributes a factor of the form $1 + z + z^2$ or $1 + z$.

## Solution

SAMBAS has four distinct letter types, namely S, A, M, B, with multiplicities S: 2, A: 2, M: 1, B: 1. Taking 3 letters without regard to order means choosing counts

$$x_S + x_A + x_M + x_B = 3, \qquad 0 \le x_S, x_A \le 2, \quad 0 \le x_M, x_B \le 1.$$

The generating function is therefore

$$(1 + z + z^2)(1 + z + z^2)(1 + z)(1 + z) = (1+z+z^2)^2(1+z)^2.$$

Since $(1+z+z^2)^2 = 1 + 2z + 3z^2 + 2z^3 + z^4$ and $(1+z)^2 = 1 + 2z + z^2$, the coefficient of $z^3$ is

$$2 \cdot 1 + 3 \cdot 2 + 2 \cdot 1 = 10.$$

The ten selections are SSA, SSM, SSB, SAA, SAM, SAB, AAM, AAB, SMB, AMB.
