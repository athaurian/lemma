---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q23"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 23
question_label: "22"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 46-48)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slides 47-48 carry no printed answer, so the solution was derived here."
---

## Problem

Tentukan nilai $a$, $b$, $c$ sedemikian sehingga suku banyak $y = ax^{2} + bx + c$ melalui titik-titik $(1, 2)$, $(-1, 6)$, dan $(2, 3)$

## Hint

Substitute each point into $y = ax^{2} + bx + c$ to obtain a linear system in $a$, $b$, $c$, then solve it.

## Solution

Substituting the three points gives

$$\begin{aligned} a + b + c &= 2, && (1, 2) \\ a - b + c &= 6, && (-1, 6) \\ 4a + 2b + c &= 3. && (2, 3) \end{aligned}$$

Subtracting the second equation from the first gives $2b = -4$, so $b = -2$. Subtracting the first equation from the third gives $3a + b = 1$, hence $3a = 3$ and $a = 1$. Finally $c = 2 - a - b = 2 - 1 + 2 = 3$.

So

$$y = x^{2} - 2x + 3.$$

Checking: $y(1) = 2$, $y(-1) = 6$, and $y(2) = 3$.
