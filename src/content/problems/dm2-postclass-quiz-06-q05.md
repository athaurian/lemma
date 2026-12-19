---
id: "dm2-postclass-quiz-06-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal DK (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-dk"
question_number: 1
question_label: "1DK"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
---

## Problem

Nyatakan relasi rekurensi berikut ke dalam bentuk tertutup fungsi pembangkitnya.

$$a_n = -6a_{n-2} \quad \text{dengan } a_0 = -2,\ a_1 = 1 \text{ dan } n \ge 2$$

## Hint

Let $G(z) = \sum_{n \ge 0} a_n z^n$. Sum the recurrence over $n \ge 2$, substitute the initial values, and solve the resulting linear equation for $G(z)$.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. For $n \ge 2$, $a_n = -6a_{n-2}$, hence

$$G(z) - a_0 - a_1 z = \sum_{n \ge 2} a_n z^n = -6z^2 \sum_{m \ge 0} a_m z^m = -6z^2 G(z).$$

With $a_0 = -2$ and $a_1 = 1$,

$$G(z) + 2 - z = -6z^2 G(z), \qquad G(z)(1 + 6z^2) = -2 + z, \qquad G(z) = \frac{z-2}{1+6z^2}.$$

Expanding, $G(z) = -2 + z + 12z^2 - 6z^3 - 72z^4 + \cdots$, whose coefficients satisfy $a_n = -6a_{n-2}$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Menyatakan barisan $a_n$ ke dalam deret pangkat:

$$\sum_{n=2}^{\infty} a_n z^n = \sum_{n=2}^{\infty} -6a_{n-2} z^n$$

$$a_2 z^2 + a_3 z^3 + a_4 z^4 + \cdots = -6a_0 z^2 - 6a_1 z^3 - 6a_2 z^4 - \cdots$$

$$a_2 z^2 + a_3 z^3 + a_4 z^4 + \cdots = -6z^2 (a_0 + a_1 z + a_2 z^2 + \cdots)$$

Misalkan $G(z) = a_0 z^0 + a_1 z^1 + a_2 z^2 + \cdots$, maka deret pangkat sebelumnya dapat diubah menjadi:

$$G(z) - a_0 - a_1 z = -6z^2 G(z)$$

$$G(z) + 2 - z = -6z^2 G(z)$$

$$G(z) + 6z^2 G(z) = -2 + z$$

$$G(z)(1 + 6z^2) = -2 + z$$

$$G(z) = \frac{-2 + z}{1 + 6z^2}$$
