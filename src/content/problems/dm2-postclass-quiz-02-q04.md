---
id: "dm2-postclass-quiz-02-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe X (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-x"
question_number: 4
question_label: "4X"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-X-contoh-solusi.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Jika $\mathrm{KPK}(a, b)$ adalah $2^{10} \cdot 3^{11} \cdot 5^{7} \cdot 7^{11} \cdot 11^{6}$ dan diketahui $a \cdot b = 2^{10} \cdot 3^{16} \cdot 5^{9} \cdot 7^{12} \cdot 11^{8}$

Periksa apakah $14 \mid \mathrm{FPB}(a, b)$ BENAR atau SALAH. Berikan penjelasan

## Hint

Use $\mathrm{FPB}(a,b) \cdot \mathrm{KPK}(a,b) = a \cdot b$: the exponent of each prime in the gcd is its exponent in $a \cdot b$ minus its exponent in the lcm.

## Solution

From $\mathrm{FPB}(a,b) \cdot \mathrm{KPK}(a,b) = a \cdot b$,

$$\mathrm{FPB}(a,b) = \frac{2^{10} \cdot 3^{16} \cdot 5^{9} \cdot 7^{12} \cdot 11^{8}}{2^{10} \cdot 3^{11} \cdot 5^{7} \cdot 7^{11} \cdot 11^{6}} = 3^{5} \cdot 5^{2} \cdot 7 \cdot 11^{2}.$$

Since $14 = 2 \cdot 7$, the number $14$ divides $\mathrm{FPB}(a,b)$ only if both $2$ and $7$ do. The gcd contains the factor $7$ but no factor $2$, because its exponent of 2 is $10 - 10 = 0$. Hence $\mathrm{FPB}(a,b)$ is odd and $14 \nmid \mathrm{FPB}(a,b)$. The claim is **SALAH**. (Python: the exponent differences give exactly the factorization above, and the resulting value is odd.)

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Jawaban: SALAH.
- $a \cdot b = \mathrm{FPB}(a,b) \cdot \mathrm{KPK}(a,b)$.
- $2^{10} \cdot 3^{16} \cdot 5^{9} \cdot 7^{12} \cdot 11^{8} = \mathrm{FPB}(a,b) \cdot 2^{10} \cdot 3^{11} \cdot 5^{7} \cdot 7^{11} \cdot 11^{6}$.
- $\mathrm{FPB}(a,b) = 3^{5} \cdot 5^{2} \cdot 7 \cdot 11^{2}$.
- $\mathrm{FPB}(a,b)$ akan habis dibagi 14 jika $\mathrm{FPB}(a,b)$ habis dibagi 2 dan habis dibagi 7.
- Pada kenyataannya, $\mathrm{FPB}(a,b)$ tidak memiliki faktor prima 2, sehingga tidak habis dibagi 2.
- Maka, $\mathrm{FPB}(a,b)$ tidak habis dibagi 14.
