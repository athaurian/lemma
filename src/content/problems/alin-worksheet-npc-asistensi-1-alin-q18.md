---
id: "alin-worksheet-npc-asistensi-1-alin-q18"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 18
question_label: "Slide 24"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "ada 2 persamaan yang identik"
  - key: "b"
    text: "semua jawaban benar"
  - key: "c"
    text: "ada persamaan yang merupakan jumlahan 2 persamaan lain"
  - key: "d"
    text: "ada persamaan yang merupakan kelipatan yang lain"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 24)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide's key is b, 'semua jawaban benar'. A zero row guarantees only that the rows are linearly dependent, so a, c and d are possible causes, not necessary consequences. The solution explains this."
---

## Problem

EBT(A) mempunyai baris nol, A merupakan matriks augmented, maka …

a. ada 2 persamaan yang identik

b. semua jawaban benar

c. ada persamaan yang merupakan jumlahan 2 persamaan lain

d. ada persamaan yang merupakan kelipatan yang lain

## Hint

A zero row in the reduced form means one equation was eliminated down to $0 = 0$. What does that say about the rows of the original matrix?

## Solution

The slide's key is **b, semua jawaban benar**, read as: a zero row can arise from any of the listed causes.

A zero row in $\operatorname{EBT}(A)$ means that after elimination one equation became $0 = 0$, so that row is a linear combination of the other rows. Depending on the matrix, the dependence can show up as

- Two identical equations (a).
- One equation equal to a sum of two others (c).
- One equation a scalar multiple of another (d).

For example, the augmented matrix

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

has a zero row.

[Verification Note: strictly, a zero row guarantees only linear dependence, not each of a, c, d in every instance. The rows $(1,0)$, $(0,1)$, $(1,2)$ are dependent, with no two rows identical and none a multiple of another, so a and d can fail. The options are read as possible causes, which is what the key marks.]
