---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 63 / book p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, verify that the following matrices and scalars satisfy the stated properties of Theorem 1.4.1.

$$A=\begin{bmatrix}3&-1\\2&4\end{bmatrix},\quad B=\begin{bmatrix}0&2\\1&-4\end{bmatrix},\quad C=\begin{bmatrix}4&1\\-3&-2\end{bmatrix},\quad a=4,\quad b=-7$$

(a) $a(BC)=(aB)C=B(aC)$
(b) $A(B-C)=AB-AC$
(c) $(B+C)A=BA+CA$
(d) $a(bC)=(ab)C$

## Hint

Compute both sides of each identity with the given matrices.

## Solution

(a) All three products equal $\begin{bmatrix}-24&-16\\64&36\end{bmatrix}$.

(b) $A(B-C)=\begin{bmatrix}-16&5\\8&-6\end{bmatrix}=AB-AC$.

(c) $(B+C)A=\begin{bmatrix}18&8\\-18&-22\end{bmatrix}=BA+CA$.

(d) $a(bC)=4(-7C)=-28C=\begin{bmatrix}-112&-28\\84&56\end{bmatrix}=(ab)C$.
