---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q143"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q143.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: "Exercise 7"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 338
    excerpt: 'In Exercises 7–8, find $\overline{A}$, $\operatorname{Re}(A)$, $\operatorname{Im}(A)$, $\det(A)$, and $\operatorname{tr}(A)$. 7. $A = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix}$'
---

## Problem

9. Let $A$ be the matrix given in Exercise 7, and let $B$ be the matrix

$$B = \begin{bmatrix} 1 - i \\ 2i \end{bmatrix}$$

Confirm that these matrices have the properties stated in Theorem 5.3.2.

## Hint

Theorem 5.3.2 states $\overline{\overline{A}} = A$, $\overline{A^T} = (\overline{A})^T$, and $\overline{AB} = \overline{A}\,\overline{B}$. Compute both sides of each identity.

## Solution

For $A = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix}$ and $B = \begin{bmatrix} 1 - i \\ 2i \end{bmatrix}$ we have

$$\overline{A} = \begin{bmatrix} 5i & 4 \\ 2 + i & 1 - 5i \end{bmatrix}, \qquad \overline{B} = \begin{bmatrix} 1 + i \\ -2i \end{bmatrix}.$$

(a) $\overline{\overline{A}} = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix} = A$, and likewise $\overline{\overline{B}} = B$.

(b) $A^T = \begin{bmatrix} -5i & 2 - i \\ 4 & 1 + 5i \end{bmatrix}$, so $\overline{A^T} = \begin{bmatrix} 5i & 2 + i \\ 4 & 1 - 5i \end{bmatrix}$, which equals $(\overline{A})^T$. Also $\overline{B^T} = \overline{\begin{bmatrix} 1 - i & 2i \end{bmatrix}} = \begin{bmatrix} 1 + i & -2i \end{bmatrix} = (\overline{B})^T$.

(c) First

$$AB = \begin{bmatrix} -5i(1 - i) + 4(2i) \\ (2 - i)(1 - i) + (1 + 5i)(2i) \end{bmatrix} = \begin{bmatrix} -5i - 5 + 8i \\ (1 - 3i) + (-10 + 2i) \end{bmatrix} = \begin{bmatrix} -5 + 3i \\ -9 - i \end{bmatrix},$$

so $\overline{AB} = \begin{bmatrix} -5 - 3i \\ -9 + i \end{bmatrix}$. On the other hand,

$$\overline{A}\,\overline{B} = \begin{bmatrix} 5i & 4 \\ 2 + i & 1 - 5i \end{bmatrix}\begin{bmatrix} 1 + i \\ -2i \end{bmatrix} = \begin{bmatrix} 5i(1 + i) - 8i \\ (2 + i)(1 + i) + (1 - 5i)(-2i) \end{bmatrix} = \begin{bmatrix} -5 - 3i \\ -9 + i \end{bmatrix}.$$
