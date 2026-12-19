---
id: "dm2-postclass-quiz-02-q09"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Y (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-y"
question_number: 3
question_label: "3Y"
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

Tentukan apakah pernyataan berikut BENAR atau SALAH. Berikan pembuktiannya.

Untuk sembarang bilangan-bilangan bulat $b, c, d, e$. Jika $b, c, d$ saling relatif prima dan $c, d, e$ saling relatif prima, maka dapat disimpulkan $b, c, d, e$ saling relatif prima

## Hint

"Saling relatif prima" means pairwise coprime. The two triples overlap only in $c$ and $d$. Try small numbers where the outer pair $b, e$ shares a factor.

## Solution

The statement is **SALAH** (false). Take $b = 2$, $c = 3$, $d = 5$, $e = 4$.

- $2, 3, 5$ are pairwise coprime: $\gcd(2,3) = \gcd(2,5) = \gcd(3,5) = 1$.
- $3, 5, 4$ are pairwise coprime: $\gcd(3,5) = \gcd(3,4) = \gcd(4,5) = 1$.
- But $\gcd(2,4) = 2$, hence $2, 3, 5, 4$ are not pairwise coprime.

The hypothesis constrains only the pairs inside each triple. The two triples share $c$ and $d$, but nothing tests the pair $(b, e)$, and pairwise coprimality of the triples therefore does not extend to the whole set.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Jawaban: SALAH.
- Counter example: $b = 2, c = 3, d = 5$, dan $e = 4$.
- $2, 3, 5$ saling relatif prima, karena $\mathrm{FPB}(2, 3) = 1$, $\mathrm{FPB}(2, 5) = 1$, dan $\mathrm{FPB}(3, 5) = 1$.
- $3, 5, 4$ saling relatif prima, karena $\mathrm{FPB}(3, 5) = 1$, $\mathrm{FPB}(3, 4) = 1$, dan $\mathrm{FPB}(4, 5) = 1$.
- Akan tetapi $2, 3, 5, 4$ tidak saling relatif prima, karena $\mathrm{FPB}(2, 4) = 2$.
