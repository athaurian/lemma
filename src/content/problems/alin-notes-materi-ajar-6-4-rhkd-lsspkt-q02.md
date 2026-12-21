---
id: "alin-notes-materi-ajar-6-4-rhkd-lsspkt-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 6.4 RHKD LSSPKT"
paper_slug: "alin-notes-materi-ajar-6-4-rhkd-lsspkt"
question_number: 2
question_label: "Persamaan garis melalui 4 titik kolinier"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-6-4-rhkd-lsspkt-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_4 RHKD LSSPKT.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan persamaan garis melalui: $(0, 2)$, $(1, 5)$, $(3, 11)$, $(10, 32)$.

## Hint

Write the line as $y = ax + b$. Four points give four equations in the two unknowns $a$ and $b$, so check whether the overdetermined system is consistent.

## Solution

Substituting the four points into $y = ax + b$ gives

$$b = 2, \qquad a + b = 5, \qquad 3a + b = 11, \qquad 10a + b = 32.$$

From $b = 2$ and $a + b = 5$ we get $a = 3$. The remaining two equations are satisfied exactly: $3(3) + 2 = 11$ and $10(3) + 2 = 32$. The points are collinear, so the system is consistent with the unique solution $a = 3$, $b = 2$:

$$\boxed{y = 3x + 2}$$
