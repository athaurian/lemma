---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 38 / book p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Find two different row echelon forms of
$$\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix}.$$
This exercise shows that a matrix can have multiple row echelon forms.

## Hint

Different sequences of row operations give different echelon forms, as long as you stop at echelon form instead of continuing to reduced form.

## Solution

One echelon form comes from eliminating directly:
$$\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \xrightarrow{R_2 \leftarrow R_2 - 2R_1} \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}.$$

A different one comes from interchanging first and scaling:
$$\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{bmatrix} 2 & 7 \\ 1 & 3 \end{bmatrix} \xrightarrow{R_1 \leftarrow \frac{1}{2}R_1} \begin{bmatrix} 1 & \frac{7}{2} \\ 1 & 3 \end{bmatrix} \xrightarrow{R_2 \leftarrow R_2 - R_1} \begin{bmatrix} 1 & \frac{7}{2} \\ 0 & -\frac{1}{2} \end{bmatrix} \xrightarrow{R_2 \leftarrow -2R_2} \begin{bmatrix} 1 & \frac{7}{2} \\ 0 & 1 \end{bmatrix}.$$

The two results $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ and $\begin{bmatrix} 1 & \frac{7}{2} \\ 0 & 1 \end{bmatrix}$ are both in row echelon form and are different.