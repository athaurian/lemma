---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q36.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 9"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q35"
has_diagram: false
---

## Problem

Use the method of the preceding exercise to calculate $A^3$ and $A^4$ for
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -3 & 3 \end{bmatrix}.$$

## Hint

The characteristic polynomial is $(\lambda - 1)^3$. Write the Cayley-Hamilton relation for $A$, then multiply by powers of $A$.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = \lambda^3 - 3\lambda^2 + 3\lambda - 1,$$
so the Cayley-Hamilton relation $c_0I + c_1A + c_2A^2 + A^3 = 0$ with $c_0 = -1$, $c_1 = 3$, $c_2 = -3$ gives
$$A^3 = 3A^2 - 3A + I.$$
First
$$A^2 = \begin{bmatrix} 0 & 0 & 1 \\ 1 & -3 & 3 \\ 3 & -8 & 6 \end{bmatrix},$$
and then
$$A^3 = 3\begin{bmatrix} 0 & 0 & 1 \\ 1 & -3 & 3 \\ 3 & -8 & 6 \end{bmatrix} - 3\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & -3 & 3 \end{bmatrix} + \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -3 & 3 \\ 3 & -8 & 6 \\ 6 & -15 & 10 \end{bmatrix}.$$
Multiplying the relation by $A$,
$$A^4 = 3A^3 - 3A^2 + A = \begin{bmatrix} 3 & -8 & 6 \\ 6 & -15 & 10 \\ 10 & -24 & 15 \end{bmatrix}.$$
