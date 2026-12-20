---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q190.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 31-32, find a diagonal matrix $A$ that satisfies the given condition.
$$A^{-2}=\begin{bmatrix}9&0&0\\0&4&0\\0&0&1\end{bmatrix}$$

## Hint

If $A=\operatorname{diag}(d_1,d_2,d_3)$, then $A^{-2}=\operatorname{diag}(d_1^{-2},d_2^{-2},d_3^{-2})$.

## Solution

We need $d_1^{-2}=9$, $d_2^{-2}=4$, $d_3^{-2}=1$, so $d_1=\pm\frac13$, $d_2=\pm\frac12$, $d_3=\pm1$. One choice is
$$A=\begin{bmatrix}\frac13&0&0\\0&\frac12&0\\0&0&1\end{bmatrix}.$$
