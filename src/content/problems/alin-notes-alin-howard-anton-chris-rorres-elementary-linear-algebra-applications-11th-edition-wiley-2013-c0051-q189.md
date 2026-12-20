---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q189.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 31-32, find a diagonal matrix $A$ that satisfies the given condition.
$$A^5=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&-1\end{bmatrix}$$

## Hint

Write $A=\operatorname{diag}(d_1,d_2,d_3)$ and solve $d_i^5$ for each entry.

## Solution

For a diagonal matrix, $A^5=\operatorname{diag}(d_1^5,d_2^5,d_3^5)$. Since $1^5=1$ and $(-1)^5=-1$, we can take
$$A=\begin{bmatrix}1&0&0\\0&-1&0\\0&0&-1\end{bmatrix}.$$
