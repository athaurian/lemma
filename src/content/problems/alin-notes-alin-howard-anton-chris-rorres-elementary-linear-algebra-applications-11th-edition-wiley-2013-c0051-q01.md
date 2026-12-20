---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
references:
  - kind: section
    label: "Exercises 7-8, p. 50"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 50
    excerpt: "In Exercises 7-8, use the following matrices and either the row method or the column method, as appropriate, to find the indicated row or column. $A=\\begin{bmatrix}3&-2&7\\\\6&5&4\\\\0&4&9\\end{bmatrix}$ and $B=\\begin{bmatrix}6&-2&4\\\\0&1&3\\\\7&7&5\\end{bmatrix}$"
has_diagram: false
---

## Problem

(a) the first column of $AB$
(b) the third column of $BB$
(c) the second row of $BB$
(d) the first column of $AA$
(e) the third column of $AB$
(f) the first row of $BA$

## Hint

Compute the four matrix products once, then read off the requested rows and columns.

## Solution

With $A=\begin{bmatrix}3&-2&7\\6&5&4\\0&4&9\end{bmatrix}$ and $B=\begin{bmatrix}6&-2&4\\0&1&3\\7&7&5\end{bmatrix}$,

$$AB=\begin{bmatrix}67&41&41\\64&21&59\\63&67&57\end{bmatrix},\quad BB=\begin{bmatrix}64&14&38\\21&22&18\\77&28&74\end{bmatrix},$$
$$AA=\begin{bmatrix}-3&12&76\\48&29&98\\24&56&97\end{bmatrix},\quad BA=\begin{bmatrix}6&-6&70\\6&17&31\\63&41&122\end{bmatrix}.$$

(a) $\begin{bmatrix}67\\64\\63\end{bmatrix}$
(b) $\begin{bmatrix}38\\18\\74\end{bmatrix}$
(c) $\begin{bmatrix}21&22&18\end{bmatrix}$
(d) $\begin{bmatrix}-3\\48\\24\end{bmatrix}$
(e) $\begin{bmatrix}41\\59\\57\end{bmatrix}$
(f) $\begin{bmatrix}6&-6&70\end{bmatrix}$
