---
id: "alin-ik22-lk-04-q05"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a). Tuliskan teorema konsistensi.

(b). Diberikan matriks $A$ dan vektor $\mathbf{a}$ yang berada di $Coll(A)$. Bagaimana solusi SPL $A\mathbf{x} = \mathbf{a}$?

(c). Vektor $\mathbf{b}$ bukan merupakan kombinasi linear kolom-kolom $A$, bagaimana solusi SPL $A\mathbf{x} = \mathbf{b}$?

## Hint

A system is consistent exactly when its right-hand side lies in the column space. Then compare the particular solution with the null space.

## Solution

(a) Teorema konsistensi: the system $A\mathbf{x} = \mathbf{b}$ is consistent iff $\mathbf{b} \in Coll(A)$, that is, iff $\mathbf{b}$ is a linear combination of the columns of $A$. Equivalently, $rank(A) = rank([A \mid \mathbf{b}])$.

(b) Since $\mathbf{a} \in Coll(A)$, the system $A\mathbf{x} = \mathbf{a}$ is consistent, so at least one particular solution $\mathbf{x}_p$ exists. Every solution has the form

$$\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h, \qquad \mathbf{x}_h \in Null(A).$$

If $Null(A) = \{\mathbf{0}\}$ the solution is unique, and if $nulitas(A) > 0$ the solution set is infinite.

(c) If $\mathbf{b}$ is not a linear combination of the columns of $A$, then $\mathbf{b} \notin Coll(A)$ and $A\mathbf{x} = \mathbf{b}$ is inconsistent, so it has no solution. In this case $rank(A) < rank([A \mid \mathbf{b}])$.
