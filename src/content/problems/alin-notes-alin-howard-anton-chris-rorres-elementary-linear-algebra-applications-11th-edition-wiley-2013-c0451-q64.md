---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

12. Suppose that $A$ is skew-Hermitian.
(a) Show that $iA$ is Hermitian.
(b) Show that $A$ is unitarily diagonalizable and has pure imaginary eigenvalues.

## Hint

Use $A^* = -A$. For (a) compute $(iA)^*$. For (b) note that $A$ is normal, and compare $A\mathbf{v} = \lambda\mathbf{v}$ with the inner product $\langle A\mathbf{v}, \mathbf{v}\rangle$.

## Solution

(a) Since $A^* = -A$,
$$(iA)^* = \overline{i}\,A^* = (-i)(-A) = iA,$$
so $iA$ is Hermitian.

(b) First, $A$ is normal:
$$AA^* = A(-A) = -A^2 = (-A)A = A^*A.$$
A normal matrix is unitarily diagonalizable, so $A = UDU^*$ with $U$ unitary and $D$ diagonal.

If $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq 0$, then
$$\lambda\langle \mathbf{v}, \mathbf{v}\rangle = \langle A\mathbf{v}, \mathbf{v}\rangle = \langle \mathbf{v}, A^*\mathbf{v}\rangle = \langle \mathbf{v}, -A\mathbf{v}\rangle = -\overline{\lambda}\langle \mathbf{v}, \mathbf{v}\rangle,$$
hence $\lambda = -\overline{\lambda}$. Write $\lambda = a + bi$. Then $a + bi = -(a - bi) = -a + bi$, so $a = 0$ and $\lambda = bi$ is pure imaginary (or zero). Since the diagonal entries of $D$ are the eigenvalues, $A$ has pure imaginary eigenvalues.
