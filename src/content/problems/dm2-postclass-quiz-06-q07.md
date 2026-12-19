---
id: "dm2-postclass-quiz-06-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 06 - Kode Soal DK (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-06-dk"
question_number: 3
question_label: "3DK"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ6/Solusi PCQ-06 update 27032026.pdf (p. 7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed from it."
  - "Kode Soal BG, DK and EB are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 12 Maret 2026) as 2025/2026 Even."
---

## Problem

Gunakan fungsi pembangkit untuk menentukan solusi (bentuk eksplisit) dari relasi rekurensi

$$a_n = 5a_{n-1} - 4^n, \quad \text{dengan } a_0 = 2 \text{ dan } n \ge 1.$$

## Hint

Let $G(z) = \sum_{n \ge 0} a_n z^n$. Sum the recurrence multiplied by $z^n$ over $n \ge 1$, using $\sum_{n \ge 1} 4^n z^n = \frac{4z}{1-4z}$, then split the resulting rational function by partial fractions.

## Solution

Let $G(z) = \sum_{n \ge 0} a_n z^n$. For $n \ge 1$, $a_n = 5a_{n-1} - 4^n$, hence

$$G(z) - a_0 = 5zG(z) - \frac{4z}{1-4z}.$$

With $a_0 = 2$,

$$G(z)(1-5z) = 2 - \frac{4z}{1-4z} = \frac{2-12z}{1-4z}, \qquad G(z) = \frac{2-12z}{(1-5z)(1-4z)}.$$

Decompose $\frac{2-12z}{(1-5z)(1-4z)} = \frac{A}{1-5z} + \frac{B}{1-4z}$. Clearing denominators gives $2-12z = (A+B) - (4A+5B)z$, so $A+B = 2$ and $4A+5B = 12$, hence $A = -2$ and $B = 4$. Since $\frac{1}{1-5z} = \sum 5^n z^n$ and $\frac{1}{1-4z} = \sum 4^n z^n$,

$$a_n = -2\cdot 5^n + 4\cdot 4^n = -2\cdot 5^n + 4^{n+1}, \qquad n \ge 0.$$

Check: $a_0 = -2+4 = 2$ and $a_1 = -10+16 = 6 = 5\cdot 2 - 4$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, verbatim (math in KaTeX):

$$\sum_{n=1}^{\infty} a_n z^n = 5\sum_{n=1}^{\infty} a_{n-1} z^n - \sum_{n=1}^{\infty} 4^n z^n$$

$$a_1 z + a_2 z^2 + \cdots = 5(a_0 z + a_1 z^2 + \cdots) - (4z + 16z^2 + \cdots)$$

$$a_1 z + a_2 z^2 + \cdots = 5z(a_0 + a_1 z + \cdots) - 4z(1 + 4z + 16z^2 + \cdots)$$

Asumsikan $G(z) = a_0 + a_1 z + a_2 z^2 + \cdots$ dan diketahui deret $1 + 4z + 16z^2 + \cdots = 1/(1-4z)$, maka baris sebelumnya dapat diubah menjadi:

$$G(z) - a_0 = 5zG(z) - 4z\left(\frac{1}{1-4z}\right)$$

Diketahui $a_0 = 2$, sehingga:

$$G(z) - 2 = 5zG(z) - \left(\frac{4z}{1-4z}\right)$$

$$G(z) - 5zG(z) = \frac{2(1-4z)-4z}{1-4z}$$

$$G(z)(1-5z) = \frac{2-8z-4z}{1-4z}$$

$$G(z) = \frac{2-12z}{(1-5z)(1-4z)}$$

Lakukan dekomposisi parsial untuk menemukan nilai $A$ dan $B$ sehingga

$$\frac{2-12z}{(1-5z)(1-4z)} = \frac{A}{1-5z} + \frac{B}{1-4z}$$

Samakan penyebutnya menjadi:

$$\frac{2-12z}{(1-5z)(1-4z)} = \frac{A(1-4z)+B(1-5z)}{(1-5z)(1-4z)}$$

$$\frac{2-12z}{(1-5z)(1-4z)} = \frac{(A+B)-(4A+5B)z}{(1-5z)(1-4z)}$$

Sehingga berlaku $A+B=2$ dan $4A+5B=12$ dan diperoleh $A=-2$, $B=4$.

Bentuk tertutup relasi rekurensi yang diberikan adalah $-2\,(1/(1-5z)) + 4\,(1/(1-4z))$ sehingga bentuk eksplisitnya adalah $a_n = 2 \cdot 5^n + 4^{n+1}$, untuk $n \ge 0$.

[Verification Note: the rubric's final line prints $a_n = 2\cdot 5^{n} + 4^{n+1}$, but its own coefficients are $A = -2$ and $B = 4$, so the correct form is $a_n = -2\cdot 5^{n} + 4^{n+1}$. Checking with $n=1$ gives $6$, which matches $5a_0 - 4^{1} = 6$. The printed $+2\cdot 5^{n}$ would give $14$.]
