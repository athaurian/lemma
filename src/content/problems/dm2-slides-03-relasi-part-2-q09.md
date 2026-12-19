---
id: "dm2-slides-03-relasi-part-2-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 9
question_label: "Slide 18"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Diberikan:

- $A = \{\text{mahasiswa UI}\}$ dan
- $R = \{(x, y) \mid x, y \in A, x \text{ sefakultas dengan } y\}$

Berapakah jumlah kelas ekuivalen pada $R$?

## Hint

Two students are in the same class exactly when they are in the same faculty. Count the faculties.

## Solution

For each faculty $i$, every pair $(x_i, y_i)$ of students of faculty $i$ lies in $R$, so the students of one faculty form a single class. If $x_{i1}, x_{i2}, \ldots, x_{im}$ are the $m$ students of faculty $i$, then

$$[x_{i1}] = [x_{i2}] = \cdots = [x_{im}].$$

Different faculties give disjoint classes, and every student belongs to one. Hence each faculty forms exactly one equivalence class, so the number of equivalence classes equals the number of faculties.
