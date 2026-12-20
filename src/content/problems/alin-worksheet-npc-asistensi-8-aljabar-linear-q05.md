---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 5
question_label: "Latihan Soal 5"
points: null
language: "mixed"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 20)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
  - "The printed sentence is kept verbatim, including its awkward repetition of mempunyai."
---

## Problem

Matriks $A$ mempunyai persamaan karakteristik $\lambda^2(\lambda - 3)^3(\lambda + 1)^2 = 0$ mempunyai nilai $\det(A) = 0$.

True/False

## Hint

The roots of the characteristic equation are the eigenvalues. What does the presence of $\lambda = 0$ among them say about the determinant?

## Solution

**True.** The roots of the characteristic equation are the eigenvalues of $A$: $\lambda = 0$ (algebraic multiplicity 2), $\lambda = 3$ (algebraic multiplicity 3), and $\lambda = -1$ (algebraic multiplicity 2).

The determinant is the product of the eigenvalues counted with algebraic multiplicity:

$$\det(A) = 0 \cdot 0 \cdot 3 \cdot 3 \cdot 3 \cdot (-1) \cdot (-1) = 0.$$

The same conclusion follows directly by evaluating the characteristic polynomial at $\lambda = 0$: since $0$ is a root,

$$\det(0 \cdot I - A) = \det(-A) = (-1)^n \det(A) = 0,$$

so $\det(A) = 0$ for an $n \times n$ matrix $A$ with this characteristic equation.