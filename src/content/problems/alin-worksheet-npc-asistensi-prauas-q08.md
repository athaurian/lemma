---
id: "alin-worksheet-npc-asistensi-prauas-q08"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 8
question_label: "Slide 16"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
  - "The answer slide computes T(1,2) = (1,4), but the printed formula gives (2,4). The conclusion that T is not linear is unaffected."
---

## Problem

Kenapa fungsi ini bukan termasuk transformasi linear?

$T: \mathbb{R}^2 \to \mathbb{R}^2$. $T: (a, b) \to (ab, 2a + b)$

## Hint

A linear map must satisfy $T(u+v) = T(u) + T(v)$ and $T(ku) = kT(u)$. Test the first property with two simple vectors.

## Solution

Let $T(a,b) = (ab, 2a+b)$ and test additivity with $u = (1,1)$ and $v = (1,2)$:

$$T(u) = (1,3), \qquad T(v) = (2,4), \qquad T(u) + T(v) = (3,7).$$

For the sum $u+v$:

$$T(u+v) = T(2,3) = (2 \cdot 3, 2 \cdot 2 + 3) = (6,7).$$

Since $(3,7) \neq (6,7)$, we have $T(u+v) \neq T(u) + T(v)$, so $T$ is not a linear transformation.

The product $ab$ in the first coordinate is what breaks linearity. In general $T(ku) = (k^2ab, 2ka + kb)$ while $kT(u) = (kab, 2ka + kb)$, and $k^2 \neq k$ for $k \notin \{0,1\}$ when $ab \neq 0$. The second property fails as well.
