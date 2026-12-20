---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Let $0$ denote a $2\times2$ matrix, each of whose entries is zero.

(a) Is there a $2\times2$ matrix $A$ such that $A\neq0$ and $AA=0$? Justify your answer.

(b) Is there a $2\times2$ matrix $A$ such that $A\neq0$ and $AA=A$? Justify your answer.

## Hint

Try matrices with a single nonzero entry for (a), and a diagonal matrix with entries $0$ and $1$ for (b).

## Solution

(a) Yes. For $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}\neq0$ we have $A^2=\begin{bmatrix}0&0\\0&0\end{bmatrix}=0$.

(b) Yes. For $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}\neq0$ we have $A^2=A$. (The identity matrix is another example.)
