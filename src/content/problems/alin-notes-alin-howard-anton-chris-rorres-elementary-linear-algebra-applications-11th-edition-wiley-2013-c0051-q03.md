---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q03.py"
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

(a) Express each column vector of $AB$ as a linear combination of the column vectors of $A$.
(b) Express each column vector of $BA$ as a linear combination of the column vectors of $B$.

## Hint

The $j$th column of $AB$ is $A$ times the $j$th column of $B$, and the $j$th column of $BA$ is $B$ times the $j$th column of $A$.

## Solution

(a) $AB=\begin{bmatrix}67&41&41\\64&21&59\\63&67&57\end{bmatrix}$ and the columns of $B$ are $\begin{bmatrix}6\\0\\7\end{bmatrix},\begin{bmatrix}-2\\1\\7\end{bmatrix},\begin{bmatrix}4\\3\\5\end{bmatrix}$, so
$$\text{col}_1(AB)=6c_1+0c_2+7c_3,\quad \text{col}_2(AB)=-2c_1+c_2+7c_3,\quad \text{col}_3(AB)=4c_1+3c_2+5c_3,$$
where $c_1,c_2,c_3$ are the columns of $A$.

(b) $BA=\begin{bmatrix}6&-6&70\\6&17&31\\63&41&122\end{bmatrix}$ and the columns of $A$ are $\begin{bmatrix}3\\6\\0\end{bmatrix},\begin{bmatrix}-2\\5\\4\end{bmatrix},\begin{bmatrix}7\\4\\9\end{bmatrix}$, so
$$\text{col}_1(BA)=3d_1+6d_2+0d_3,\quad \text{col}_2(BA)=-2d_1+5d_2+4d_3,\quad \text{col}_3(BA)=7d_1+4d_2+9d_3,$$
where $d_1,d_2,d_3$ are the columns of $B$.
