---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q96.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-4, find the distinct singular values of $A$.
$$A = \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}$$

## Hint

$A$ is diagonal, so $A^TA$ is diagonal too.

## Solution

$$A^TA = \begin{bmatrix} 9 & 0 \\ 0 & 16 \end{bmatrix},$$
whose eigenvalues are $9$ and $16$. The singular values are $\sqrt{16} = 4$ and $\sqrt{9} = 3$, and they are distinct:
$$4, \qquad 3.$$
