---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q144.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise 8"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 338
    excerpt: 'In Exercises 7–8, find $\overline{A}$, $\operatorname{Re}(A)$, $\operatorname{Im}(A)$, $\det(A)$, and $\operatorname{tr}(A)$. 8. $A = \begin{bmatrix} 4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix}$'
---

## Problem

10. Let $A$ be the matrix given in Exercise 8, and let $B$ be the matrix

$$B = \begin{bmatrix} 5i \\ 1 - 4i \end{bmatrix}$$

Confirm that these matrices have the properties stated in Theorem 5.3.2.

## Hint

Theorem 5.3.2 states $\overline{\overline{A}} = A$, $\overline{A^T} = (\overline{A})^T$, and $\overline{AB} = \overline{A}\,\overline{B}$. Compute both sides of each identity.

## Solution

For $A = \begin{bmatrix} 4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 5i \\ 1 - 4i \end{bmatrix}$ we have

$$\overline{A} = \begin{bmatrix} -4i & 2 + 3i \\ 2 - 3i & 1 \end{bmatrix}, \qquad \overline{B} = \begin{bmatrix} -5i \\ 1 + 4i \end{bmatrix}.$$

(a) $\overline{\overline{A}} = \begin{bmatrix} 4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix} = A$, and likewise $\overline{\overline{B}} = B$.

(b) $A^T = \begin{bmatrix} 4i & 2 + 3i \\ 2 - 3i & 1 \end{bmatrix}$, so $\overline{A^T} = \begin{bmatrix} -4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix}$, which equals $(\overline{A})^T$. Also $\overline{B^T} = \overline{\begin{bmatrix} 5i & 1 - 4i \end{bmatrix}} = \begin{bmatrix} -5i & 1 + 4i \end{bmatrix} = (\overline{B})^T$.

(c) First

$$AB = \begin{bmatrix} 4i(5i) + (2 - 3i)(1 - 4i) \\ (2 + 3i)(5i) + 1(1 - 4i) \end{bmatrix} = \begin{bmatrix} -20 + (-10 - 11i) \\ (-15 + 10i) + (1 - 4i) \end{bmatrix} = \begin{bmatrix} -30 - 11i \\ -14 + 6i \end{bmatrix},$$

so $\overline{AB} = \begin{bmatrix} -30 + 11i \\ -14 - 6i \end{bmatrix}$. On the other hand,

$$\overline{A}\,\overline{B} = \begin{bmatrix} -4i & 2 + 3i \\ 2 - 3i & 1 \end{bmatrix}\begin{bmatrix} -5i \\ 1 + 4i \end{bmatrix} = \begin{bmatrix} -20 + (-10 + 11i) \\ (-15 - 10i) + (1 + 4i) \end{bmatrix} = \begin{bmatrix} -30 + 11i \\ -14 - 6i \end{bmatrix}.$$
