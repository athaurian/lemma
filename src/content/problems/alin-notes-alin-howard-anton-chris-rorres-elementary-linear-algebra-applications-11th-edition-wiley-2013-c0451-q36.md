---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q36.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

33. Under what conditions is the following matrix normal?
$$A = \begin{bmatrix} a & 0 & 0 \\ 0 & 0 & c \\ 0 & b & 0 \end{bmatrix}$$

## Hint

Compute $AA^{*}$ and $A^{*}A$ and compare the diagonal entries.

## Solution

Since
$$A^{*} = \begin{bmatrix} \bar a & 0 & 0 \\ 0 & 0 & \bar b \\ 0 & \bar c & 0 \end{bmatrix},$$
direct multiplication gives
$$AA^{*} = \begin{bmatrix} |a|^2 & 0 & 0 \\ 0 & |c|^2 & 0 \\ 0 & 0 & |b|^2 \end{bmatrix}, \qquad A^{*}A = \begin{bmatrix} |a|^2 & 0 & 0 \\ 0 & |b|^2 & 0 \\ 0 & 0 & |c|^2 \end{bmatrix}.$$
These are equal exactly when $|b|^2 = |c|^2$, that is, when $|b| = |c|$. The entry $a$ is arbitrary. So $A$ is normal if and only if $|b| = |c|$.
