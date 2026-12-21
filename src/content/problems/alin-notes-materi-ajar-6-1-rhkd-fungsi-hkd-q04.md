---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 4
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

1. Definisikan hasil kali titik di $R^2$ dengan rumus hasil kali titik yang lain (dengan melibatkan cosinus sudut antara $\mathbf{a}$ dan $\mathbf{b}$)
2. Definisikan hasil kali titik di $R^3$
3. Definisikan hasil kali titik di $R^n$
4. B/S hasil kali titik di $R^n$ adalah fungsi dari $R^n$ ke $R$

## Hint

Recall the geometric definition through the angle, and then extend the coordinate sum from two and three coordinates to $n$. For the true/false item, be precise about what the domain of the function is.

## Solution

1. For vectors $\mathbf{a}$ and $\mathbf{b}$ in $R^2$ with angle $\theta$ between them, $\mathbf{a} \cdot \mathbf{b} = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$. This agrees with the coordinate formula because $a_1b_1 + a_2b_2 = \|\mathbf{a}\|\,\|\mathbf{b}\|\cos\theta$.
2. For $\mathbf{a} = (a_1, a_2, a_3)$ and $\mathbf{b} = (b_1, b_2, b_3)$ in $R^3$, $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$.
3. For $\mathbf{a} = (a_1, \dots, a_n)$ and $\mathbf{b} = (b_1, \dots, b_n)$ in $R^n$, $\mathbf{a} \cdot \mathbf{b} = \sum_{i=1}^{n} a_ib_i = a_1b_1 + \cdots + a_nb_n$.
4. S (salah). The dot product is a function from $R^n \times R^n$ to $R$, not from $R^n$ to $R$: it takes an ordered pair of vectors and returns a scalar. A function $R^n \to R$ would take a single vector.
