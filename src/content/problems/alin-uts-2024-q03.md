---
id: "alin-uts-2024-q03"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\det(A) = 1$"
  - key: "b"
    text: "$\\operatorname{adj}(A) = A^{-1}\\operatorname{adj}(A^{-1})$"
  - key: "c"
    text: "$A$ adalah matriks ortogonal"
  - key: "d"
    text: "$\\operatorname{adj}(A) = A\\operatorname{adj}(A)$"
correct_choice: "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uts-2024-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 7-10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source marks d as the answer. Option b is also false for x not a multiple of 2*pi: adj(A) = A^-1 while A^-1 adj(A^-1) = I, so the equality forces A = I. The deck only checks A^-1 adj(A^-1) = I."
---

## Problem

Definisikan $A = \begin{pmatrix} \cos(x) & \sin(x) \\ -\sin(x) & \cos(x) \end{pmatrix}$. Manakah pernyataan di bawah ini yang tidak benar

a. $\det(A) = 1$

b. $\operatorname{adj}(A) = A^{-1}\operatorname{adj}(A^{-1})$

c. $A$ adalah matriks ortogonal

d. $\operatorname{adj}(A) = A\operatorname{adj}(A)$

## Hint

For a $2 \times 2$ matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ we have $\det(A) = ad - bc$ and $\operatorname{adj}(A) = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.

## Solution

Write $A = \begin{pmatrix} \cos x & \sin x \\ -\sin x & \cos x \end{pmatrix}$.

- **a.** $\det(A) = \cos^2 x - \sin x(-\sin x) = \cos^2 x + \sin^2 x = 1$. True.
- **c.** Since $\det(A) = 1$, $A^{-1} = \operatorname{adj}(A) = \begin{pmatrix} \cos x & -\sin x \\ \sin x & \cos x \end{pmatrix} = A^{T}$, so $A$ is orthogonal. True.
- **d.** $\operatorname{adj}(A) = A\operatorname{adj}(A)$ gives $\operatorname{adj}(A)(I - A) = 0$, so either $\operatorname{adj}(A) = 0$ or $A = I$. For general $x$ neither holds (at $x = \pi/4$, $\operatorname{adj}(A) \neq 0$ and $A \neq I$). False.
- **b.** Because $\det(A) = 1$, $\operatorname{adj}(A) = A^{-1}$ and $\operatorname{adj}(A^{-1}) = \det(A^{-1})(A^{-1})^{-1} = A$, so the right-hand side is $A^{-1}A = I$. The deck checks that $A^{-1}\operatorname{adj}(A^{-1}) = I$, but b would need $\operatorname{adj}(A) = I$, that is $A = I$. For $x$ that is not a multiple of $2\pi$ it fails as well.

The statement marked as the answer in the source is **d**.