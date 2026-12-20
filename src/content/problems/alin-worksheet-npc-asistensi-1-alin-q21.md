---
id: "alin-worksheet-npc-asistensi-1-alin-q21"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 27)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The source figure is a coloured GeoGebra plot. It was redrawn in TikZ in black ink with solid, dashed and dotted lines to replace the three colours."
  - "The three lines are y = -4/5 x, y = -2/3 x + 2/3 and y = -5x + 10, read from the source image. Their pairwise intersections are three distinct points."
---

## Problem

Berikut merupakan representasi geometris dari SPL yang…

![Three lines on a coordinate grid: two nearly parallel descending lines crossed by a steep line, with the three pairwise intersection points all different](/diagrams/alin-worksheet-npc-asistensi-1-alin-q21-fig1.svg)

a. Tidak konsisten

b. Konsisten

c. Memiliki solusi unik

d. Tak hingga banyak solusi

e. Memiliki 3 solusi

## Hint

A solution of a 2-unknown system is a point shared by all the lines. Compare where the lines meet pairwise.

## Solution

The answer is **a, tidak konsisten**.

The three lines drawn are

$$y = -\tfrac{4}{5}x, \qquad y = -\tfrac{2}{3}x + \tfrac{2}{3}, \qquad y = -5x + 10.$$

Their pairwise intersections are three different points:

- The two nearly parallel lines meet at $(-5, 4)$.
- The steep line meets the first one at $\left(\tfrac{50}{21}, -\tfrac{40}{21}\right)$.
- The steep line meets the second one at $\left(\tfrac{28}{13}, -\tfrac{10}{13}\right)$.

No single point lies on all three lines, so the system has no common solution and is inconsistent.

The general rule: a 2-unknown system has one solution when all lines pass through a common point, infinitely many solutions when the lines coincide, and no solution when the lines meet at different points and none coincide. Option e is never possible, since a linear system in two unknowns cannot have exactly three solutions.
