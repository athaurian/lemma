---
id: "alin-worksheet-npc-asistensi-prauas-q11"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 11
question_label: "Slide 20"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Vektor-vektor Eigen yang bebas linear dari $A$ membentuk basis $\mathbb{R}^3$'
  - key: "b"
    text: 'SPL $(A + I)x = O$ mempunyai tak hingga banyak penyelesaian'
  - key: "c"
    text: 'multiplisitas geometri$(3) = 1$'
correct_choice: "a"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 20-21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
  - "The answer slide states total mg = 3, but the eigenvalues -1 and 3 have geometric multiplicities 1 and 1. The total is 2."
---

## Problem

Diberikan $A = \begin{pmatrix} 1 & 2 & 1 \\ 1 & 0 & 2 \\ 1 & 1 & 0 \end{pmatrix}$. Pernyataan berikut ini bernilai benar, kecuali...

a. Vektor-vektor Eigen yang bebas linear dari $A$ membentuk basis $\mathbb{R}^3$

b. SPL $(A + I)x = O$ mempunyai tak hingga banyak penyelesaian

c. multiplisitas geometri$(3) = 1$

## Hint

Compute the characteristic polynomial, then the dimension of each eigenspace, $\dim(\text{Null}(A - \lambda I))$. Independent eigenvectors span $\mathbb{R}^3$ only if the total geometric multiplicity is $3$.

## Solution

**Answer: a.** Compute the characteristic polynomial first:

$$\det(A - \lambda I) = \begin{vmatrix} 1-\lambda & 2 & 1 \\ 1 & -\lambda & 2 \\ 1 & 1 & -\lambda \end{vmatrix} = -\lambda^3 + \lambda^2 + 5\lambda + 3 = -(\lambda+1)^2(\lambda-3).$$

So the eigenvalues are $\lambda = -1$ with $m_a(-1) = 2$, and $\lambda = 3$ with $m_a(3) = 1$.

For $\lambda = -1$:

$$A + I = \begin{pmatrix} 2 & 2 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1 \end{pmatrix},$$

which has rank $2$, giving $\dim E_{-1} = 3 - 2 = 1$.

For $\lambda = 3$, $m_a(3) = 1$ forces $1 \le m_g(3) \le 1$, which gives $m_g(3) = 1$ (directly, $A - 3I$ has rank $2$).

Check the statements:

- a: false, and the exception. The total geometric multiplicity is $1 + 1 = 2 < 3$, so only two linearly independent eigenvectors exist, and they cannot form a basis of $\mathbb{R}^3$.
- b: true. $(A+I)x = O$ has a null space of dimension $1$, so its solution set is a line through the origin.
- c: true, as computed.

## Rubric Notes

Official answer printed on p. 21: Vektor-vektor Eigen yang bebas linear dari A membentuk basis R³.

[Verification Note: SymPy gives $\det(A - \lambda I) = -(\lambda+1)^2(\lambda-3)$, with $\dim E_{-1} = 1$ and $\dim E_3 = 1$. The printed explanation claims a total geometric multiplicity of 3, but the total is 2, which is why option a fails.]
