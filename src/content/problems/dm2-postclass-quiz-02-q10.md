---
id: "dm2-postclass-quiz-02-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Y (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-y"
question_number: 4
question_label: "4Y"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Y-contoh-solusi.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
  - "The Y sheet's header prints 'Tipe Soal: X' on every page (template typo); the variant is filed as Y from its filename and its distinct problem values."
---
## Problem

Jika $\mathrm{KPK}(a, b)$ adalah $2^{10} \cdot 3^{12} \cdot 5^{7} \cdot 7^{11} \cdot 11^{6}$ dan diketahui $a \cdot b = 2^{10} \cdot 3^{14} \cdot 5^{9} \cdot 7^{12} \cdot 11^{8}$

Periksa apakah $15 \mid \mathrm{FPB}(a, b)$ BENAR atau SALAH. Berikan penjelasan

## Hint

Use $\mathrm{FPB}(a,b) \cdot \mathrm{KPK}(a,b) = a \cdot b$: the exponent of each prime in the gcd is its exponent in $a \cdot b$ minus its exponent in the lcm.

## Solution

From $\mathrm{FPB}(a,b) \cdot \mathrm{KPK}(a,b) = a \cdot b$,

$$\mathrm{FPB}(a,b) = \frac{2^{10} \cdot 3^{14} \cdot 5^{9} \cdot 7^{12} \cdot 11^{8}}{2^{10} \cdot 3^{12} \cdot 5^{7} \cdot 7^{11} \cdot 11^{6}} = 3^{2} \cdot 5^{2} \cdot 7 \cdot 11^{2}.$$

Since $15 = 3 \cdot 5$, the number $15$ divides $\mathrm{FPB}(a,b)$ only if both $3$ and $5$ do. The gcd contains $3^{2}$ and $5^{2}$, hence $15 \mid \mathrm{FPB}(a,b)$ and the claim is **BENAR**. (Python: the exponent differences give exactly the factorization above, and $3^2 \cdot 5^2 \cdot 7 \cdot 11^2$ is divisible by 15.)

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Jawaban: BENAR.
- $a \cdot b = \mathrm{FPB}(a,b) \cdot \mathrm{KPK}(a,b)$.
- $2^{10} \cdot 3^{14} \cdot 5^{9} \cdot 7^{12} \cdot 11^{8} = \mathrm{FPB}(a,b) \cdot 2^{10} \cdot 3^{12} \cdot 5^{7} \cdot 7^{11} \cdot 11^{6}$.
- $\mathrm{FPB}(a,b) = 3^{2} \cdot 5^{2} \cdot 7 \cdot 11^{2}$.
- $\mathrm{FPB}(a,b)$ akan habis dibagi 15 jika $\mathrm{FPB}(a,b)$ habis dibagi 3 dan habis dibagi 5.
- Pada kenyataannya, $\mathrm{FPB}(a,b)$ memiliki faktor prima 3 dan 5.
- Maka, $\mathrm{FPB}(a,b)$ habis dibagi 15.
