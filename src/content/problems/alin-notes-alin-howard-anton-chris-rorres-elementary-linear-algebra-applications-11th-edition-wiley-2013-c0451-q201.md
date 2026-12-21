---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q201"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q201.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

11. $T: R^2 \to R^2$ is the rotation about the origin through an angle of $45^\circ$, $B$ is the standard basis, and $B' = \{v_1, v_2\}$, where
$$v_1 = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), \quad v_2 = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right).$$

## Hint

The standard matrix of a $45^\circ$ rotation is $\frac{1}{\sqrt{2}}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, and the columns of $P = P_{B' \to B}$ form the same matrix. Both $P$ and $[T]_B$ represent rotation by $45^\circ$, so they commute.

## Solution

The standard matrix of the rotation is
$$[T]_B = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix},$$
and since $B$ is standard,
$$P = P_{B' \to B} = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix} = [T]_B.$$
$P$ is orthogonal, so $P^{-1} = P^T$. Then
$$[T]_{B'} = P^{-1}[T]_B P = P^T P P = P = \begin{bmatrix} \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{2}} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{bmatrix}.$$
Geometrically: $B'$ is obtained from the standard basis by a $45^\circ$ rotation, and a rotation commutes with a rotation, so the matrix of $T$ looks the same in both bases.
