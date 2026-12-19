---
id: "dm2-postclass-quiz-06-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal BG (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-bg"
question_number: 1
question_label: "1BG"
points: 20
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
---

## Problem

Nyatakan relasi rekurensi berikut ke dalam bentuk tertutup fungsi pembangkitnya.

$$a_n = -7a_{n-2} \quad \text{dengan } a_0 = 1,\ a_1 = -3 \text{ dan } n \ge 2$$

## Hint

Let $G(z) = \sum_{n \ge 0} a_n z^n$. Reindex the recurrence for $n \ge 2$ into an identity between power series and solve for $G(z)$.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. For every $n \ge 2$, $a_n = -7a_{n-2}$, so summing over $n \ge 2$ gives

$$G(z) - a_0 - a_1 z = \sum_{n \ge 2} a_n z^n = \sum_{n \ge 2} -7a_{n-2} z^n = -7z^2 \sum_{m \ge 0} a_m z^m = -7z^2 G(z).$$

With $a_0 = 1$ and $a_1 = -3$,

$$G(z)(1 + 7z^2) = 1 - 3z, \qquad G(z) = \frac{1 - 3z}{1 + 7z^2}.$$

Expanding, $G(z) = 1 - 3z - 7z^2 + 21z^3 + 49z^4 - \cdots$, whose coefficients satisfy $a_n = -7a_{n-2}$.

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim (math in KaTeX):

Menyatakan barisan $a_n$ ke dalam deret pangkat:

$$\sum_{n=2}^{\infty} a_n z^n = \sum_{n=2}^{\infty} -7a_{n-2} z^n$$

$$a_2 z^2 + a_3 z^3 + a_4 z^4 + \cdots = -7a_0 z^2 - 7a_1 z^3 - 7a_2 z^4 - \cdots$$

$$a_2 z^2 + a_3 z^3 + a_4 z^4 + \cdots = -7z^2 (a_0 + a_1 z + a_2 z^2 + \cdots)$$

Misalkan $G(z) = a_0 z^0 + a_1 z^1 + a_2 z^2 + \cdots$, maka deret pangkat sebelumnya dapat diubah menjadi:

$$G(z) - a_0 - a_1 z = -7z^2 G(z)$$

$$G(z) - 1 - (-3)z = -7z^2 G(z)$$

$$G(z) + 7z^2 G(z) = 1 + 3z$$

$$G(z)(1 + 7z^2) = 1 + 3z$$

$$G(z) = \frac{1 + 3z}{1 + 7z^2}$$

[Verification Note: the step from $G(z)-1-(-3)z$ to $G(z)+7z^{2}G(z)=1+3z$ moves the $-(-3)z$ term to the right with the wrong sign. The identity should read $G(z)(1+7z^{2}) = 1-3z$, so $G(z) = \frac{1-3z}{1+7z^{2}}$. Expanding the corrected form gives $a_0 = 1$, $a_1 = -3$ and $a_n = -7a_{n-2}$, which matches the recurrence.]
