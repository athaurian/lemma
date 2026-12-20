---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 26
question_label: "T1"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q157.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 81 / book p. 67)"
rubric_files: []
has_diagram: false
---

## Problem

Colors in print media, on computer monitors, and on television screens are implemented using what are called "color models". For example, in the RGB model, colors are created by mixing percentages of red (R), green (G), and blue (B), and in the YIQ model (used in TV broadcasting), colors are created by mixing percentages of luminescence (Y) with percentages of a chrominance factor (I) and a chrominance factor (Q). The conversion from the RGB model to the YIQ model is accomplished by the matrix equation
$$\begin{bmatrix}Y\\I\\Q\end{bmatrix}=\begin{bmatrix}.299&.587&.114\\.596&-.275&-.321\\.212&-.523&.311\end{bmatrix}\begin{bmatrix}R\\G\\B\end{bmatrix}.$$
What matrix would you use to convert the YIQ model to the RGB model?

## Hint

The reverse conversion is the inverse of the given coefficient matrix.

## Solution

The matrix converting YIQ to RGB is the inverse of the RGB-to-YIQ matrix:
$$\begin{bmatrix}.299&.587&.114\\.596&-.275&-.321\\.212&-.523&.311\end{bmatrix}^{-1}\approx\begin{bmatrix}1.0000&0.9557&0.6199\\1.0000&-0.2716&-0.6469\\1.0000&-1.1082&1.7051\end{bmatrix}.$$
