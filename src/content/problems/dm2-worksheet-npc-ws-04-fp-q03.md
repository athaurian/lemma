---
id: "dm2-worksheet-npc-ws-04-fp-q03"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 04 - Fungsi Pembangkit (Matematika Diskrit 2)"
paper_slug: "dm2-worksheet-npc-ws-04-fp"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-ws-04-fp-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/WS 04 FP.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Latihan 3: Dengan langkah yang sama, carilah solusi untuk relasi rekurensi $a_n = 5a_{n-1} - 6a_{n-2}$ dengan $a_0 = 6$ dan $a_1 = 30$

## Hint

Multiply by $z^n$ and sum from $n \ge 2$ so that both shifted sums become complete copies of $G(z)$, then use partial fractions.

## Solution

Let $G(z) = \sum_{n\ge0} a_n z^n$. For $n \ge 2$, $a_n z^n = 5a_{n-1}z^n - 6a_{n-2}z^n$. Summing:

$$G(z) - a_0 - a_1 z = 5z(G(z) - a_0) - 6z^2 G(z).$$

With $a_0 = 6$ and $a_1 = 30$:

$$G(z)(1 - 5z + 6z^2) = a_0 + (a_1 - 5a_0)z = 6,$$

so

$$G(z) = \frac{6}{(1-2z)(1-3z)}.$$

Partial fractions: $\frac{6}{(1-2z)(1-3z)} = \frac{A}{1-2z} + \frac{B}{1-3z}$ with $A(1-3z) + B(1-2z) = 6$. Matching coefficients gives $A + B = 6$ and $3A + 2B = 0$, hence $A = -12$ and $B = 18$:

$$G(z) = \frac{-12}{1-2z} + \frac{18}{1-3z}, \qquad a_n = 18 \cdot 3^n - 12 \cdot 2^n.$$

Check: $a_0 = 18 - 12 = 6$ and $a_1 = 54 - 24 = 30$.
