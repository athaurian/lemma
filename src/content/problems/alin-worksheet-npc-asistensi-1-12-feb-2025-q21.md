---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q21"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 21
question_label: "Slide 27"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Tidak konsisten"
  - key: "b"
    text: "Konsisten"
  - key: "c"
    text: "Memiliki solusi unik"
  - key: "d"
    text: "Tak hingga banyak solusi"
  - key: "e"
    text: "Memiliki 3 solusi"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 27)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source figure is a coloured GeoGebra plot. It was redrawn in TikZ in black ink with the two nearly parallel lines solid and dashed and the steep line dotted."
  - "The three lines are y = -2/3 x + 2/3, y = -4/5 x and y = -5 x + 10, measured from the source image."
---

## Problem

Berikut merupakan representasi geometris dari SPL yang…

a. Tidak konsisten

b. Konsisten

c. Memiliki solusi unik

d. Tak hingga banyak solusi

e. Memiliki 3 solusi

![Three lines on a coordinate grid: two nearly parallel lines crossed by a steep line, with the three pairwise intersection points all different](/diagrams/alin-worksheet-npc-asistensi-1-12-feb-2025-q21-fig1.svg)

## Hint

Look at where the lines meet pairwise. A system in two unknowns is consistent exactly when all the lines share a common point.

## Solution

The answer is **a, tidak konsisten**.

The three lines are

$$y = -\tfrac{2}{3}x + \tfrac{2}{3}, \qquad y = -\tfrac{4}{5}x, \qquad y = -5x + 10.$$

Their pairwise intersections are three different points:

- The two nearly parallel lines meet at $(-5, 4)$.
- The steep line meets the first one at $\left(\tfrac{28}{13}, -\tfrac{10}{13}\right)$.
- The steep line meets the second one at $\left(\tfrac{50}{21}, -\tfrac{40}{21}\right)$.

There is no point common to all three lines, so the system has no solution. The general rule: an SPL in two unknowns is consistent with one solution when all lines pass through one point, consistent with infinitely many solutions when the lines coincide, and inconsistent when the lines meet at different points and none coincide.
