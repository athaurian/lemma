---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 7
question_label: "NO 07"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 13-14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide header says T/F and the answer slide opens with 'Jawaban: Salah', although the item is an open explanation question. The substantive answer on the slide is that the matrix must be an n x n matrix with an inverse."
---

## Problem

Matriks seperti apa yang bisa menjadi matriks yang membangkitkan hasil kali dalam di $\mathbb{R}^n$? Jelaskan

## Hint

Define $\langle u,v\rangle = (Au)\cdot(Av)$ and check positivity. It reduces to asking when $Av = 0$ forces $v = 0$.

## Solution

For an $n \times n$ matrix $A$, define
$$\langle u,v\rangle_A = (Au)\cdot(Av) = u^{T}A^{T}Av.$$
This is an inner product exactly when $A$ is invertible, that is, when $A$ has an inverse.

- Symmetry: $u^{T}A^{T}Av = (u^{T}A^{T}Av)^{T} = v^{T}A^{T}Au$.
- Additivity and homogeneity: matrix multiplication and the dot product are linear in each argument.
- Positivity: $\langle v,v\rangle_A = \|Av\|^{2} \ge 0$, with equality exactly when $Av = 0$.

If $A$ is invertible, $Av = 0$ implies $v = 0$, so positivity is satisfied. If $A$ is not invertible, there exists a nonzero $v$ with $Av = 0$, and then $\langle v,v\rangle_A = 0$ for that nonzero $v$, which breaks positivity.

Hence the generating matrix must be an $n \times n$ matrix with an inverse. The same argument shows that $\langle u,v\rangle = u^{T}Mv$ is an inner product exactly when $M$ is symmetric and positive definite, and for $M = A^{T}A$ this happens exactly when $A$ is invertible.
