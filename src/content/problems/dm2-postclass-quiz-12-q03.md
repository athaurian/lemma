---
id: "dm2-postclass-quiz-12-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 12 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-12-c"
question_number: 1
question_label: "1C"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the problem. The Problem section recovers that statement."
  - "Tipe A, B and C are printed together on one sheet, so each variant is filed as its own problem (paper slugs -a, -b, -c)."
  - "Academic year and term inferred from the printed date (Kamis, 21 Mei 2026) as 2025/2026 Even."
---

## Problem

Buatlah sebuah graf dengan 6 verteks dan 6 edge yang memiliki lintasan Euler namun tidak memiliki sirkuit Euler.

## Hint

An Euler path uses every edge exactly once. A connected graph has one exactly when at most two vertices have odd degree, and it has an Euler circuit only when every degree is even.

## Solution

One such graph is the multigraph

$$G = (\{a, b, c, d, e, f\}, \{(a, b), (b, c), (c, d), (d, e), (e, f), (e, f)\}),$$

which has 6 vertices and 6 edges. Its degrees are

$$\deg(a) = 1, \quad \deg(b) = 2, \quad \deg(c) = 2, \quad \deg(d) = 2, \quad \deg(e) = 3, \quad \deg(f) = 2.$$

The graph is connected and has exactly two vertices of odd degree, a and e, so an Euler path exists, for example

$$L_1 = \langle a, b, c, d, e, f, e \rangle,$$

which traverses every edge exactly once. An Euler circuit would need every degree even, so none exists.

## Rubric Notes

Official solution, verbatim (math in KaTeX):

- Diberikan $G$ adalah graf tidak berarah dengan $G = (\{a, b, c, d, e, f\}, \{(a, b), (b, c), (c, d), (d, e), (e, f), (e, f)\})$.
- Diperoleh salah satu lintasan Euler-nya adalah $L_1 = \langle a, b, c, d, e, f, e \rangle$.
- $G$ tidak memiliki sirkuit Euler karena terdapat tepat dua verteks yang berderajat ganjil, yaitu $a$ dan $e$.

Catatan (printed for Soal 1):

- Mahasiswa diperkenankan memberi bentuk bentuk lain asalkan masih memenuhi apa yang diminta soal.
- Mahasiswa diperkenankan menuliskan graf dalam bentuk tupel himpunan maupun gambar.

Re-checked with Python: the degrees are $(1, 2, 2, 2, 3, 2)$ for 6 vertices, exactly two are odd, and the path uses each edge of the multiset exactly once.
