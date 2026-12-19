---
id: "dm2-postclass-quiz-06-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal BG (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-bg"
question_number: 3
question_label: "3BG"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
---

## Problem

Gunakan fungsi pembangkit untuk menentukan solusi (bentuk eksplisit) dari relasi rekurensi

$$a_n = -2a_{n-1} + 7^n, \quad \text{dengan } a_0 = 3 \text{ dan } n \ge 1.$$

## Hint

Let $G(z) = \sum_{n \ge 0} a_n z^n$. Sum the recurrence multiplied by $z^n$ over $n \ge 1$, using $\sum_{n \ge 1} 7^n z^n = \frac{7z}{1-7z}$, then expand the resulting rational function by partial fractions.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. For $n \ge 1$, $a_n = -2a_{n-1} + 7^n$, hence

$$G(z) - a_0 = -2zG(z) + \frac{7z}{1-7z}.$$

With $a_0 = 3$,

$$G(z)(1+2z) = 3 + \frac{7z}{1-7z} = \frac{3 - 14z}{1-7z}, \qquad G(z) = \frac{3-14z}{(1+2z)(1-7z)}.$$

Decompose $\frac{3-14z}{(1+2z)(1-7z)} = \frac{A}{1+2z} + \frac{B}{1-7z}$. Clearing denominators gives $3-14z = (A+B) - (7A-2B)z$, so $A+B = 3$ and $7A-2B = 14$, hence $A = 20/9$ and $B = 7/9$. Since $\frac{1}{1+2z} = \sum (-2)^n z^n$ and $\frac{1}{1-7z} = \sum 7^n z^n$,

$$a_n = \frac{20}{9}(-2)^n + \frac{7}{9}\cdot 7^n, \qquad n \ge 0.$$

Check: $a_0 = \frac{20}{9}+\frac{7}{9} = 3$, and $a_1 = -\frac{40}{9}+\frac{49}{9} = 1 = -2\cdot 3 + 7$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX):

$$\sum_{n=1}^{\infty} a_n z^n = -2\sum_{n=1}^{\infty} a_{n-1} z^n + \sum_{n=1}^{\infty} 7^n z^n$$

$$a_1 z + a_2 z^2 + \cdots = -2(a_0 z + a_1 z^2 + \cdots) + (7z + 49z^2 + \cdots)$$

$$a_1 z + a_2 z^2 + \cdots = -2z(a_0 + a_1 z + \cdots) + 7z(1 + 7z + 49z^2 + \cdots)$$

Asumsikan $G(z) = a_0 + a_1 z + a_2 z^2 + \cdots$ dan diketahui deret $1 + 7z + 49z^2 + \cdots = 1/(1-7z)$, maka baris sebelumnya dapat diubah menjadi:

$$G(z) - a_0 = -2zG(z) + 7z\left(\frac{1}{1-7z}\right)$$

Diketahui $a_0 = 3$, sehingga:

$$G(z) - 3 = -2zG(z) + \left(\frac{7z}{1-7z}\right)$$

$$G(z) + 2zG(z) = \frac{3(1-7z)+7z}{1-7z}$$

$$G(z)(1+2z) = \left(\frac{3-21z+7z}{1-7z}\right)$$

$$G(z) = \left(\frac{3-14z}{(1+2z)(1-7z)}\right)$$

Lakukan dekomposisi parsial untuk menemukan nilai $A$ dan $B$ sehingga

$$\frac{3-14z}{(1+2z)(1-7z)} = \frac{A}{1+2z} + \frac{B}{1-7z}$$

Samakan penyebutnya menjadi:

$$\frac{3-14z}{(1+2z)(1-7z)} = \frac{A(1-7z)+B(1+2z)}{(1+2z)(1-7z)}$$

$$\frac{3-14z}{(1+2z)(1-7z)} = \frac{(A+B)-(7A-2B)z}{(1+2z)(1-7z)}$$

Sehingga berlaku $A+B=3$ dan $7A-2B=14$ dan diperoleh $A=20/9$, $B=7/9$.

Bentuk tertutup relasi rekurensi yang diberikan adalah $20/9\,(1/(1+2z)) + 7/9\,(1/(1-7z))$ sehingga bentuk eksplisitnya adalah $a_n = 20/9\,(-2)^n + 7/9 \cdot 7^n$, untuk $n \ge 0$.
