---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-5 (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-nve"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
rubric_files: []
has_diagram: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (NVE).pdf (p. 29)"
---

## Problem

Vektor $u$ dan $v$ merupakan vektor eigen dari $A$ yang bersesuaian dengan nilai eigen yang berbeda; maka $u$ dan $v$ bebas linear.

## Hint

Assume $c_1u + c_2v = 0$, apply $A$ to both sides, and use that the two eigenvalues differ.

## Solution

**Benar** (true). Let $Au = \lambda_1 u$ and $Av = \lambda_2 v$ with $\lambda_1 \neq \lambda_2$. Eigenvectors are nonzero, so $u \neq \mathbf{0}$ and $v \neq \mathbf{0}$.

Suppose $c_1u + c_2v = \mathbf{0}$. Applying $A$ to both sides gives

$$c_1\lambda_1u + c_2\lambda_2v = \mathbf{0}.$$

Subtracting $\lambda_2$ times the first equation from this one yields

$$c_1(\lambda_1 - \lambda_2)u = \mathbf{0}.$$

Since $\lambda_1 \neq \lambda_2$ and $u \neq \mathbf{0}$, it follows that $c_1 = 0$. Then $c_2v = \mathbf{0}$ with $v \neq \mathbf{0}$ gives $c_2 = 0$. Hence $u$ and $v$ are linearly independent.
