---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q168.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 86 / book p. 72)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-10, find $A^2$, $A^{-2}$, and $A^{-k}$ (where $k$ is any integer) by inspection.
$$A=\begin{bmatrix}-2&0&0&0\\0&-4&0&0\\0&0&-3&0\\0&0&0&2\end{bmatrix}$$

## Hint

For a diagonal matrix, raise each diagonal entry to the power.

## Solution

A^2=\begin{bmatrix}4&0&0&0\\0&16&0&0\\0&0&9&0\\0&0&0&4\end{bmatrix},\quad A^{-2}=\begin{bmatrix}\frac14&0&0&0\\0&\frac1{16}&0&0\\0&0&\frac19&0\\0&0&0&\frac14\end{bmatrix},\quad A^{-k}=\operatorname{diag}((-2)^{-k},(-4)^{-k},(-3)^{-k},2^{-k})
