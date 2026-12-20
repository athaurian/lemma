---
id: "alin-worksheet-npc-asistensi-7-aljabar-linear-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 7 Aljabar Linear"
paper_slug: "alin-asistensi-7-2025"
question_number: 7
question_label: "Slide 14"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 7 Aljabar Linear.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The deck's answer slide (p. 15) states False and sketches V x V -> R."
---

## Problem

Hasil kali dalam pada ruang vektor $V$ adalah fungsi yang memetakan elemen di $V$ ke $R$

## Hint

An inner product receives a pair of vectors before it returns a number.

## Solution

False. An inner product on a real vector space $V$ is a function $\langle \cdot, \cdot \rangle \colon V \times V \to R$ that takes an ordered pair of vectors $(u,v)$ and returns a scalar. It has two arguments, so it is not a function $V \to R$. A function $V \to R$ would be a linear functional on $V$, for example the map $u \mapsto \langle u, w \rangle$ for a fixed vector $w$.