---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q142.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-8, state whether the transformation is an isomorphism. No proof required.

3. $a + bx + cx^2 + dx^3 \to \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ from $P_3$ to $M_{22}$.

## Hint

Both spaces have dimension $4$, and the map reads off the four coefficients as the four entries.

## Solution

Yes, it is an isomorphism. The map is linear in the coefficients and both spaces have dimension $4$. It is one-to-one, since the matrix is zero only when $a = b = c = d = 0$, hence the polynomial is zero. It is onto, since every matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is the image of $a + bx + cx^2 + dx^3$. Its inverse reads the entries of a matrix as coefficients.
