---
id: "dm1-slides-strong-induction-bagian-2-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Strong Induction (Bagian 2)"
paper_slug: "dm1-slides-strong-induction-bagian-2"
question_number: 3
question_label: "Soal 3 - Induksi Matematika Biasa"
points: null
language: "id"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "md_01/slides/strong_induction_bagian_2_upd_301120_0809.pdf (pp. 12-17)"
rubric_files: []
references:
  - kind: problem
    id: dm1-slides-strong-induction-bagian-2-q02
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints a complete worked solution for this variant (pp. 13-17), which makes the entry rubric-verified. No separate rubric document and no point weights exist."
  - "The slides print no academic year or term, so both are Unknown."
  - "The same problem with a strong-induction solution is q02. This entry keeps the ordinary-induction solution the deck presents on pp. 12-17."
  - "The stamp sketches on pp. 15-16 illustrate the replacement steps already stated in prose, and the sketch on p. 16 does not match the text (it suggests swapping one 5 for one 4). They are not reproduced as diagrams."
---

## Problem

Dapatkah persoalan di Soal 3 diselesaikan dengan Induksi Matematika Biasa?

Buktikan bahwa setiap perangko sebesar 12 rupiah atau lebih dapat dibuat dengan menggunakan perangko 4 rupiah dan 5 rupiah

## Hint

Yes, ordinary induction suffices with a case split in the step. If the representation of $k$ uses at least one 4-rupiah stamp, swap that 4 for a 5. If it uses only 5-rupiah stamps then $k$ is a multiple of 5 with $k \ge 15$, and four 4-rupiah stamps replace three 5-rupiah stamps.

## Solution

Answer: yes. Let $P(n)$ be the statement that $n$ rupiah of postage can be made from 4-rupiah and 5-rupiah stamps, that is, $n = 4a + 5b$ for integers $a, b \ge 0$.

**Base case.** $P(12)$ is true since $12 = 3 \cdot 4$.

**Inductive step.** Assume $P(k)$ for an integer $k \ge 12$, say $k = 4a + 5b$ with $a, b \ge 0$. We prove $P(k+1)$ by considering two cases.

*Case 1: $a \ge 1$*, that is, the representation of $k$ uses at least one 4-rupiah stamp. Replace one 4-rupiah stamp by one 5-rupiah stamp:
$$k + 1 = 4(a-1) + 5(b+1).$$

*Case 2: $a = 0$*, that is, $k$ is made only of 5-rupiah stamps. Then $k = 5b$, and $k \ge 12$ forces $b \ge 3$, so $k \ge 15$. Replace three 5-rupiah stamps by four 4-rupiah stamps:
$$k + 1 = 5b + 1 = 5(b-3) + 16 = 5(b-3) + 4 \cdot 4.$$

In both cases $k+1 = 4a' + 5b'$ with $a', b' \ge 0$, so $P(k+1)$ is true. Since $P(k) \implies P(k+1)$ for every $k \ge 12$ and $P(12)$ is true, ordinary induction yields $P(n)$ for every $n \ge 12$. So the problem can indeed be solved by ordinary induction, at the cost of the extra case analysis. $\blacksquare$
