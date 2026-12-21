---
id: "alin-notes-materi-ajar-4-1-aljabar-vektor-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 4.1 Aljabar Vektor"
paper_slug: "alin-notes-materi-ajar-4-1-aljabar-vektor"
question_number: 3
question_label: "Soal"
points: null
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-4-1-aljabar-vektor-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 4_1 Aljabar Vektor.pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Menjumlahkan vektor secara aljabar

Soal

a. Jumlahkan dua vektor berikut secara geometris $(2^{13}, 19, 1003)$ dan $(1/3, 127, -79)$

b. Jumlahkan secara aljabar kedua vektor di atas

c. Apa kelebihan penyajian aljabar?

## Hint

For the geometric sum, place the second vector at the tip of the first. For the algebraic sum, add corresponding components, and keep the fraction exact.

## Solution

a. Geometrically, draw $(2^{13}, 19, 1003)$ as an arrow from the origin, then draw $(1/3, 127, -79)$ starting at its tip. The sum is the arrow from the origin to the tip of the second vector (the triangle rule, equivalently the parallelogram rule). With components in the thousands, any drawing to scale makes $1/3$ invisible and the picture imprecise, which is exactly the motivation for the algebraic method.

b. Algebraically, add corresponding components:

$$
(2^{13}, 19, 1003)+(1/3, 127, -79) = \left(8192+\frac{1}{3},\ 19+127,\ 1003-79\right) = \left(\frac{24577}{3},\ 146,\ 924\right).
$$

c. The algebraic representation is exact regardless of how large or awkward the numbers are, requires no drawing to scale, treats every component independently, works the same in any dimension, and is easy to check and to automate. The geometric picture stays useful for insight, but it is not reliable for computing.
