---
id: "alin-npc-lk-05-q16"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 16
question_label: "B7"
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$T(a, b, c, d) = 0$'
  - key: "b"
    text: '$T(a, b, c, d) = d x^{2} + (b + c)x + a$'
  - key: "c"
    text: '$T(a, b, c, d) = (a + d)x + b$'
  - key: "d"
    text: '$T(a, b, c, d) = (a + b)x^{2} + (c + d)x + 1$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini yang bukan transformasi linear $T: \mathbb{R}^{4} \to P^{2}$ adalah

**Pilihan Ganda** (bisa lebih dari 1 jawaban)

a. $T(a, b, c, d) = 0$

b. $T(a, b, c, d) = dx^{2} + (b + c)x + a$

c. $T(a, b, c, d) = (a + d)x + b$

d. $T(a, b, c, d) = (a + b)x^{2} + (c + d)x + 1$

Alasan/penjelasan:

## Hint

A linear map must send $(0,0,0,0)$ to the zero polynomial. Check that first, then check whether each coefficient is a linear combination of $a, b, c, d$.

## Solution

A map $T: \mathbb{R}^{4} \to P^{2}$ is linear exactly when every coefficient of the output polynomial is a linear function of $a, b, c, d$ (with no constant term added).

- **a.** $T(a,b,c,d) = 0$ is the zero map: $T(u + v) = 0 = T(u) + T(v)$ and $T(ku) = 0 = kT(u)$. Linear.
- **b.** $T(a,b,c,d) = d x^{2} + (b + c)x + a$: the coefficients are $d$, $b + c$ and $a$, all linear in the coordinates. Linear.
- **c.** $T(a,b,c,d) = (a + d)x + b$: the coefficients are $a + d$ and $b$. Linear.
- **d.** $T(a,b,c,d) = (a + b)x^{2} + (c + d)x + 1$: the constant term is $1$, so $T(0,0,0,0) = 1 \neq 0$. A linear map must send the zero vector to the zero vector, so this map is not linear.

Hence the answer is **d**.
