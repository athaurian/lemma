---
id: "dm2-postclass-quiz-02-q15"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 02 - Tipe Z (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-02-z"
question_number: 3
question_label: "3Z"
points: 15
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ2/PCQ-02-Z-contoh-solusi.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Academic year and term inferred from the printed date (Kamis, 12 Februari 2026) as 2025/2026 Even."
---
## Problem

Tentukan apakah pernyataan berikut BENAR atau SALAH. Berikan pembuktiannya.

Untuk sembarang bilangan-bilangan bulat $c, d, e, f$. Jika $c, d, e$ saling relatif prima dan $d, e, f$ saling relatif prima, maka dapat disimpulkan $c, d, e, f$ saling relatif prima

## Hint

"Saling relatif prima" means pairwise coprime. The two triples overlap only in $d$ and $e$. Try small numbers where the outer pair $c, f$ shares a factor.

## Solution

The statement is **SALAH** (false). Take $c = 2$, $d = 3$, $e = 5$, $f = 4$.

- $2, 3, 5$ are pairwise coprime: $\gcd(2,3) = \gcd(2,5) = \gcd(3,5) = 1$.
- $3, 5, 4$ are pairwise coprime: $\gcd(3,5) = \gcd(3,4) = \gcd(4,5) = 1$.
- But $\gcd(2,4) = 2$, hence $2, 3, 5, 4$ are not pairwise coprime.

The hypothesis constrains only the pairs inside each triple. The two triples share $d$ and $e$, but nothing tests the pair $(c, f)$, and pairwise coprimality of the triples therefore does not extend to the whole set.

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution, verbatim (math in KaTeX):

- Jawaban: SALAH.
- Counter example: $c = 2, d = 3, e = 5$, dan $f = 4$.
- $2, 3, 5$ saling relatif prima, karena $\mathrm{FPB}(2, 3) = 1$, $\mathrm{FPB}(2, 5) = 1$, dan $\mathrm{FPB}(3, 5) = 1$.
- $3, 5, 4$ saling relatif prima, karena $\mathrm{FPB}(3, 5) = 1$, $\mathrm{FPB}(3, 4) = 1$, dan $\mathrm{FPB}(4, 5) = 1$.
- Akan tetapi $2, 3, 5, 4$ tidak saling relatif prima, karena $\mathrm{FPB}(2, 4) = 2$.
