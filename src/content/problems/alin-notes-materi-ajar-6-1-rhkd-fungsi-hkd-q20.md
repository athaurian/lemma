---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 20
question_label: "PR: berikan masing-masing 4 contoh"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 58)"
rubric_files: []
has_diagram: false
---

## Problem

PR: berikan masing-masing 4 contoh

a. Fungsi HKD di $R^3$

1. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$
2. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$
3. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$
4. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$

b. Fungsi BUKAN HKD di $R^3$

1. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$
2. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$
3. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$
4. $\langle \mathbf{a}, \mathbf{b} \rangle = \ldots$

## Hint

For part a, positive weights or an invertible matrix give valid products. For part b, break one axiom on purpose: use a negative or zero coefficient, or make the form vanish on a nonzero vector.

## Solution

a. Four inner products on $R^3$:

1. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_1 + a_2b_2 + a_3b_3$ (the dot product).
2. $\langle \mathbf{a}, \mathbf{b} \rangle = 2a_1b_1 + 3a_2b_2 + 4a_3b_3$ (positive weights).
3. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_1 + 5a_2b_2 + \frac{1}{2}a_3b_3$ (positive weights).
4. $\langle \mathbf{a}, \mathbf{b} \rangle = (a_1 + a_2)(b_1 + b_2) + (a_2 + a_3)(b_2 + b_3) + a_3b_3$. This is $A\mathbf{a} \cdot A\mathbf{b}$ with $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$, and $A$ is invertible.

b. Four functions on $R^3$ that are not inner products:

1. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_1 + a_2b_2 - a_3b_3$. Negative weight: $\langle \mathbf{e}_3, \mathbf{e}_3 \rangle = -1$.
2. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_1 + a_2b_2$. Not definite: $\langle \mathbf{e}_3, \mathbf{e}_3 \rangle = 0$ with $\mathbf{e}_3 \neq \mathbf{0}$.
3. $\langle \mathbf{a}, \mathbf{b} \rangle = a_1b_2 + a_2b_1 + a_3b_3$. Not positive definite: with $\mathbf{a} = (1, -1, 0)$, $\langle \mathbf{a}, \mathbf{a} \rangle = -2$.
4. $\langle \mathbf{a}, \mathbf{b} \rangle = (a_1 + a_2 + a_3)(b_1 + b_2 + b_3)$. Not definite: with $\mathbf{a} = (1, -1, 0)$, $\langle \mathbf{a}, \mathbf{a} \rangle = 0$ while $\mathbf{a} \neq \mathbf{0}$.
