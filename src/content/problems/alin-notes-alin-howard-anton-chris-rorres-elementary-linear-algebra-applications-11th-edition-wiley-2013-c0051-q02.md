---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q02.py"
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

(a) Express each column vector of $AA$ as a linear combination of the column vectors of $A$.
(b) Express each column vector of $BB$ as a linear combination of the column vectors of $B$.

## Hint

The $j$th column of $AA$ is $A$ times the $j$th column of $A$, so its coefficients are the entries of that column of $A$.

## Solution

Let $A=[c_1\ c_2\ c_3]$ and $B=[d_1\ d_2\ d_3]$ be the column decompositions.

(a) $AA=\begin{bmatrix}-3&12&76\\48&29&98\\24&56&97\end{bmatrix}$, so
$$\text{col}_1(AA)=3c_1+6c_2+0c_3,\quad \text{col}_2(AA)=-2c_1+5c_2+4c_3,\quad \text{col}_3(AA)=7c_1+4c_2+9c_3.$$

(b) $BB=\begin{bmatrix}64&14&38\\21&22&18\\77&28&74\end{bmatrix}$, so
$$\text{col}_1(BB)=6d_1+0d_2+7d_3,\quad \text{col}_2(BB)=-2d_1+d_2+7d_3,\quad \text{col}_3(BB)=4d_1+3d_2+5d_3.$$
