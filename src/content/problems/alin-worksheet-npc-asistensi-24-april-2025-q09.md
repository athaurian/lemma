---
id: "alin-worksheet-npc-asistensi-24-april-2025-q09"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$0^{\circ}$'
  - key: "b"
    text: '$30^{\circ}$'
  - key: "c"
    text: '$45^{\circ}$'
  - key: "d"
    text: '$90^{\circ}$'
correct_choice: "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The PDF text layer drops the square roots in u and v; the vectors were read from the page render: u = (0, √2, √2), v = (0, -1/√2, 1/√2)."
  - "The yellow highlight on option a is a student annotation, not a key; the handwritten note points to d as the correct answer."
---

## Problem

Diberikan $u$ dan $v$ di $R^3$ sebagai berikut.

$$u = (0, \sqrt{2}, \sqrt{2})$$

$$v = (0, -1/\sqrt{2}, 1/\sqrt{2})$$

Sudut antara $u$ dan $v$ adalah...

a. $0^{\circ}$

b. $30^{\circ}$

c. $45^{\circ}$

d. $90^{\circ}$

## Hint

Use $\cos \theta = \dfrac{u \cdot v}{|u|\,|v|}$. Compute the dot product first, and note that $\sqrt{2} \cdot \dfrac{1}{\sqrt{2}} = 1$.

## Solution

Compute the dot product:

$$u \cdot v = 0 \cdot 0 + \sqrt{2}\left(-\frac{1}{\sqrt{2}}\right) + \sqrt{2}\left(\frac{1}{\sqrt{2}}\right) = 0 - 1 + 1 = 0.$$

The lengths are $|u| = \sqrt{2 + 2} = 2$ and $|v| = \sqrt{\tfrac{1}{2} + \tfrac{1}{2}} = 1$. Hence

$$\cos \theta = \frac{u \cdot v}{|u|\,|v|} = \frac{0}{2} = 0,$$

so $\theta = 90^{\circ}$, option **d**.
