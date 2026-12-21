---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q109"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
question_number: 49
question_label: "49"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: True is selected."
---

## Problem

Komposisi dua transformasi linear tidak komutatif, tetapi asosiatif.

## Hint

Compare $(T_{1} \circ T_{2})(\mathbf{x})$ with $(T_{2} \circ T_{1})(\mathbf{x})$, and apply the definition of composition three times.

## Solution

Composition is associative:

$$((T_{1} \circ T_{2}) \circ T_{3})(\mathbf{x}) = T_{1}(T_{2}(T_{3}(\mathbf{x}))) = (T_{1} \circ (T_{2} \circ T_{3}))(\mathbf{x}).$$

It is not commutative in general: with $T_{1}(x, y) = (x, 0)$ and $T_{2}(x, y) = (y, x)$,

$$T_{1} \circ T_{2}(x, y) = (y, 0), \qquad T_{2} \circ T_{1}(x, y) = (0, x),$$

which differ. The statement is **True**.
