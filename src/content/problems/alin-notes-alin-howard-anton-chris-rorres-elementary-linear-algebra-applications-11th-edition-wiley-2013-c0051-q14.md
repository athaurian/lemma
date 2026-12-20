---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
references:
  - kind: example
    label: "Example 5, Section 1.2"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 20
    excerpt: "Solve the linear system $x-y+2z=5$, $2x-2y+4z=10$, $3x-3y+6z=15$. The solution is given by the parametric equations $x=5+r-2s$, $y=r$, $z=s$."
has_diagram: false
---

## Problem

For the linear system in Example 5 of Section 1.2, express the general solution that we obtained in that example as a linear combination of column vectors that contain only numerical entries. [Suggestion: Rewrite the general solution as a single column vector, then write that column vector as a sum of column vectors each of which contains at most one parameter, and then factor out the parameters.]

## Hint

Split $\begin{bmatrix}5+r-2s\\r\\s\end{bmatrix}$ into a constant vector plus $r$ times one vector plus $s$ times another.

## Solution

The general solution is $x=5+r-2s$, $y=r$, $z=s$, that is,
$$\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}5+r-2s\\r\\s\end{bmatrix}=\begin{bmatrix}5\\0\\0\end{bmatrix}+\begin{bmatrix}r\\r\\0\end{bmatrix}+\begin{bmatrix}-2s\\0\\s\end{bmatrix}=\begin{bmatrix}5\\0\\0\end{bmatrix}+r\begin{bmatrix}1\\1\\0\end{bmatrix}+s\begin{bmatrix}-2\\0\\1\end{bmatrix}.$$
