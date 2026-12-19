---
id: "dm2-postclass-quiz-06-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal EB (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-eb"
question_number: 3
question_label: "3EB"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 11)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 11)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
---

## Problem

Gunakan fungsi pembangkit untuk menentukan solusi (bentuk eksplisit) dari relasi rekurensi

$$a_n = 7a_{n-1} - 5^n, \quad \text{dengan } a_0 = 4 \text{ dan } n \ge 1.$$

## Hint

Let $G(z) = \sum_{n \ge 0} a_n z^n$. Sum the recurrence multiplied by $z^n$ over $n \ge 1$, using $\sum_{n \ge 1} 5^n z^n = \frac{5z}{1-5z}$, then split the resulting rational function by partial fractions.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. For $n \ge 1$, $a_n = 7a_{n-1} - 5^n$, hence

$$G(z) - a_0 = 7zG(z) - \frac{5z}{1-5z}.$$

With $a_0 = 4$,

$$G(z)(1-7z) = 4 - \frac{5z}{1-5z} = \frac{4-25z}{1-5z}, \qquad G(z) = \frac{4-25z}{(1-7z)(1-5z)}.$$

Decompose $\frac{4-25z}{(1-7z)(1-5z)} = \frac{A}{1-7z} + \frac{B}{1-5z}$. Clearing denominators gives $4-25z = (A+B) - (5A+7B)z$, so $A+B = 4$ and $5A+7B = 25$, hence $A = 3/2$ and $B = 5/2$. Since $\frac{1}{1-7z} = \sum 7^n z^n$ and $\frac{1}{1-5z} = \sum 5^n z^n$,

$$a_n = \frac{3}{2}\cdot 7^n + \frac{5}{2}\cdot 5^n, \qquad n \ge 0.$$

Check: $a_0 = \frac{3}{2}+\frac{5}{2} = 4$ and $a_1 = \frac{21}{2}+\frac{25}{2} = 23 = 7\cdot 4 - 5$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX):

$$\sum_{n=1}^{\infty} a_n z^n = 7\sum_{n=1}^{\infty} a_{n-1} z^n - \sum_{n=1}^{\infty} 5^n z^n$$

$$a_1 z + a_2 z^2 + \cdots = 7(a_0 z + a_1 z^2 + \cdots) - (5z + 25z^2 + \cdots)$$

$$a_1 z + a_2 z^2 + \cdots = 7z(a_0 + a_1 z + \cdots) - 5z(1 + 5z + 25z^2 + \cdots)$$

Asumsikan $G(z) = a_0 + a_1 z + a_2 z^2 + \cdots$ dan diketahui deret $1 + 5z + 25z^2 + \cdots = 1/(1-5z)$, maka baris sebelumnya dapat diubah menjadi:

$$G(z) - a_0 = 7zG(z) - 5z\left(\frac{1}{1-5z}\right)$$

Diketahui $a_0 = 4$, sehingga:

$$G(z) - 4 = 7zG(z) - \left(\frac{5z}{1-5z}\right)$$

$$G(z) - 7zG(z) = \frac{4(1-5z)-5z}{1-5z}$$

$$G(z)(1-7z) = \left(\frac{4-20z-5z}{1-5z}\right)$$

$$G(z) = \left(\frac{4-25z}{(1-7z)(1-5z)}\right)$$

Lakukan dekomposisi parsial untuk menemukan nilai $A$ dan $B$ sehingga

$$\frac{4-25z}{(1-7z)(1-5z)} = \frac{A}{1-7z} + \frac{B}{1-5z}$$

Samakan penyebutnya menjadi:

$$\frac{4-25z}{(1-7z)(1-5z)} = \frac{A(1-5z)+B(1-7z)}{(1-7z)(1-5z)}$$

$$\frac{4-25z}{(1-7z)(1-5z)} = \frac{(A+B)-(5A+7B)z}{(1-7z)(1-5z)}$$

Sehingga berlaku $A+B=4$ dan $5A+7B=25$ dan diperoleh $A=3/2$, $B=5/2$.

Bentuk tertutup relasi rekurensi yang diberikan adalah $3/2\,(1/(1-7z)) + 5/2\,(1/(1-5z))$ sehingga bentuk eksplisitnya adalah $a_n = 3/2\,7^n + 5/2 \cdot 5^n$, untuk $n \ge 0$.
