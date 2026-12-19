---
id: "dm2-slides-drekuren-1-12-diktat-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 8
question_label: "Contoh 8"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan jumlah cara menempatkan pasangan tanda kurung '(' dan ')' pada perkalian $(n + 1)$ buah bilangan real $x_0, x_1, x_2, \ldots, x_n$, $(n \ge 0)$ untuk menunjukkan urutan perkaliannya.

## Hint

Look at the outermost multiplication: it splits the factors into a left block and a right block.

## Solution

Let $C_n$ be the number of ways to parenthesize the product of $n+1$ factors $x_0 \cdot x_1 \cdots x_n$. For $n = 0$ the only parenthesization is $(x_0)$, giving $C_0 = 1$. For $n = 1$ the only one is $(x_0 \cdot x_1)$, giving $C_1 = 1$.

For $n \ge 2$, the outermost multiplication in any full parenthesization splits the $n+1$ factors into a left block of $k+1$ factors and a right block of $n-k$ factors, for a unique $k \in \{0, 1, \ldots, n-1\}$. The left block can be parenthesized in $C_k$ ways and the right block in $C_{n-1-k}$ ways, so

$$C_n = \sum_{k=0}^{n-1} C_k C_{n-1-k} \quad \text{dengan } C_0 = 1 \text{ dan } C_1 = 1.$$

For example

$$C_2 = C_0C_1 + C_1C_0 = 2, \qquad C_3 = C_0C_2 + C_1C_1 + C_2C_0 = 5, \qquad C_4 = C_0C_3 + C_1C_2 + C_2C_1 + C_3C_0 = 14.$$

This is the Catalan sequence $1, 1, 2, 5, 14, 42, 132, \ldots$, with closed form $C_n = \frac{1}{n+1}\binom{2n}{n}$.
