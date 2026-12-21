---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q148.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

9. (a) Find an isomorphism between the vector space of all $3 \times 3$ symmetric matrices and $\mathbb{R}^6$.

(b) Find two different isomorphisms between the vector space of all $2 \times 2$ matrices and $\mathbb{R}^4$.

## Hint

A symmetric matrix is determined by its entries on and above the diagonal, six numbers in all. For (b) any invertible $4 \times 4$ rule works, for example reading the entries row by row or column by column.

## Solution

(a) A symmetric $3 \times 3$ matrix has the form
$$\begin{bmatrix} a & b & c \\ b & d & e \\ c & e & f \end{bmatrix}.$$
The map $T \mapsto (a, b, c, d, e, f)$ is linear, one-to-one (the six entries determine the matrix) and onto $\mathbb{R}^6$ (every $6$-tuple comes from such a matrix). Both spaces have dimension $6$, and this map is an isomorphism.

(b) Two examples are
$$T_1\begin{bmatrix} a & b \\ c & d \end{bmatrix} = (a, b, c, d) \quad \text{and} \quad T_2\begin{bmatrix} a & b \\ c & d \end{bmatrix} = (a, c, b, d).$$
Each is linear and invertible, with inverses that rebuild the matrix from the tuple, and $T_1 \ne T_2$ (they differ on $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, for instance).
