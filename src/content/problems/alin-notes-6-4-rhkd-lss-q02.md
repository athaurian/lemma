---
id: "alin-notes-6-4-rhkd-lss-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.4 Ruang Hasil Kali Dalam (Kuadrat Terkecil)"
paper_slug: "alin-notes-6-4-rhkd-lss"
question_number: 2
question_label: "Persamaan garis melalui 4 titik kolinier"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-6-4-rhkd-lss-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/6.4 RHKD LSS.pdf (p. 6)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan persamaan garis melalui: $(0, 2)$ $(1, 5)$, $(3, 11)$, $(10, 32)$

## Hint

Every point must satisfy $y = ax + b$. Four points give four equations in the two unknowns $a$ and $b$, so check whether the system is consistent.

## Solution

Substitute each point into $y = ax + b$:

$$b = 2, \qquad a + b = 5, \qquad 3a + b = 11, \qquad 10a + b = 32.$$

The first two equations give $a = 3$ and $b = 2$. The remaining equations confirm it: $3(3) + 2 = 11$ and $10(3) + 2 = 32$.

The system has four equations, two unknowns, and is consistent with the unique solution $a = 3$, $b = 2$. Therefore

$$\boxed{y = 3x + 2}.$$