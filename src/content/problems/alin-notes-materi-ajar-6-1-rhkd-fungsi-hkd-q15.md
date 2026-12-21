---
id: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.1 Fungsi Hasil Kali Dalam"
paper_slug: "alin-notes-materi-ajar-6-1-rhkd-fungsi-hkd"
question_number: 15
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 6_1 RHKD Fungsi HKD.pdf (p. 44)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 3

1. Jika matriks $A$ tidak mempunyai inverse, kemungkinan mana aksioma yang dilanggar?
2. Pada hasil kali dalam yang dibangkitkan oleh matriks $A$, jika $A$ adalah matriks identitas, apa yang diperoleh?

## Hint

For a product defined by $\langle \mathbf{u}, \mathbf{v} \rangle = A\mathbf{u} \cdot A\mathbf{v}$, a nonzero vector in the null space of $A$ is the key. For the identity matrix, write out what $I\mathbf{u} \cdot I\mathbf{v}$ is.

## Solution

1. Axiom 4, the positivity axiom. If $A$ has no inverse, then $A\mathbf{v} = \mathbf{0}$ for some $\mathbf{v} \neq \mathbf{0}$. For that vector,

$$\langle \mathbf{v}, \mathbf{v} \rangle = A\mathbf{v} \cdot A\mathbf{v} = \mathbf{0} \cdot \mathbf{0} = 0,$$

while $\mathbf{v} \neq \mathbf{0}$, so the condition "$\langle \mathbf{v}, \mathbf{v} \rangle = 0$ only if $\mathbf{v} = \mathbf{0}$" fails. Axioms 1 to 3 still hold, since they follow from the properties of the dot product.

2. If $A = I$, then $\langle \mathbf{u}, \mathbf{v} \rangle = I\mathbf{u} \cdot I\mathbf{v} = \mathbf{u} \cdot \mathbf{v}$, the ordinary Euclidean dot product on $R^n$.
