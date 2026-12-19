---
id: "dm2-postclass-quiz-05-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 05 - Tipe AD (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-05-ad"
question_number: 2
question_label: "2AD"
points: 30
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ5/Solusi PCQ-05-update 0903206.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe AB, AD and AE are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 5 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan barisan yang direpresentasikan oleh fungsi pembangkit berikut ini. Nyatakan barisan dalam bentuk deret pangkat yang mencakup setidaknya lima suku pertamanya.

a. [10] $G(x) = \frac{5}{1+3x}$

b. [20] $G(x) = \frac{1-7x}{1+3x^2}$

## Hint

Expand the denominators geometrically, $\frac{1}{1+3x} = \sum (-3x)^n$ and $\frac{1}{1+3x^2} = \sum (-3x^2)^n$, multiply by the numerators, and list the first coefficients.

## Solution

**Part (a).** Since $\frac{1}{1+3x} = \sum_{n \ge 0}(-3x)^n$,

$$G(x) = 5 - 15x + 45x^2 - 135x^3 + 405x^4 - \cdots,$$

so the sequence is $\langle 5, -15, 45, -135, 405, \dots \rangle$.

**Part (b).** Since $\frac{1}{1+3x^2} = \sum_{n \ge 0}(-3x^2)^n$,

$$G(x) = (1-7x)\left(1 - 3x^2 + 9x^4 - 27x^6 + \cdots\right) = 1 - 7x - 3x^2 + 21x^3 + 9x^4 - 63x^5 - 27x^6 + 189x^7 + \cdots,$$

so the sequence is $\langle 1, -7, -3, 21, 9, -63, -27, 189, \dots \rangle$.

## Rubric Notes

Point weight printed in the source: 30 points for the whole item, split as 10 + 20 across parts (a) and (b).

Official solution, verbatim (math in KaTeX):

a. Bentuk tertutup $1/(1+3x)$ menyatakan barisan geometri dengan rasio -3, yaitu $\langle 1, -3, 9, -27, 81, \dots \rangle$, sehingga jika dikalikan 5 menjadi $\langle 5, -15, 45, -135, 405, \dots \rangle$.

Dengan demikian, deret pangkat dari bentuk tertutup yang diberikan adalah (mencakup minimal lima suku pertama, barisan tak berhingga)

$$G(x) = 5 - 15x + 45x^2 - 135x^3 + 405x^4 - \cdots$$

b. Diketahui $G(x)$ bisa dibentuk dari penjumlahan barisan $1/(1+3x)$ dan $(-7x)/(1+3x^2)$.

Bentuk tertutup $1/(1+3x)$ merepresentasikan barisan $\langle 1,0,-3,0,9,0,-27,0,\dots\rangle$.

Bentuk tertutup $(-7x)/(1+3x^2)$ merepresentasikan barisan $\langle 0,-7,0,21,0,-63,0,189,\dots\rangle$.

Dengan demikian, deret pangkat dari bentuk tertutup yang diberikan adalah

$$G(x) = 1 - 7x - 3x^2 + 21x^3 + 9x^4 - 63x^5 - 27x^6 + 189x^7 + \cdots$$

Cara lain:

$$\frac{1-7x}{1+3x^2} = (1-7x)\left(1 - 3x^2 + 9x^4 - 27x^6 + 81x^8 - \cdots\right)$$

Kemudian dihitung hasil perkaliannya hingga diperoleh hasil yang sama dengan contoh jawaban pertama.

[Verification Note: The first denominator in the decomposition is printed as $1/(1+3x)$. The series $\langle 1,0,-3,0,9,\dots\rangle$ belongs to $1/(1+3x^2)$.]