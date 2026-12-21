---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-ch5supp"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 357 / book p. 343)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q33"
has_diagram: false
---

## Problem

The Cayley-Hamilton Theorem provides a method for calculating powers of a matrix. For example, if $A$ is a $2 \times 2$ matrix with characteristic equation
$$c_0 + c_1\lambda + \lambda^2 = 0$$
then $c_0I + c_1A + A^2 = 0$, so
$$A^2 = -c_1A - c_0I.$$
Multiplying through by $A$ yields $A^3 = -c_1A^2 - c_0A$, which expresses $A^3$ in terms of $A^2$ and $A$, and multiplying through by $A^2$ yields $A^4 = -c_1A^3 - c_0A^2$, which expresses $A^4$ in terms of $A^3$ and $A^2$. Continuing in this way, we can calculate successive powers of $A$ by expressing them in terms of lower powers. Use this procedure to calculate $A^2$, $A^3$, $A^4$, and $A^5$ for
$$A = \begin{bmatrix} 3 & 6 \\ 1 & 2 \end{bmatrix}.$$

## Hint

Find the characteristic equation of $A$, read off $c_0$ and $c_1$, and then multiply the relation $A^2 = -c_1A - c_0I$ by successive powers of $A$.

## Solution

The characteristic polynomial is
$$\det(\lambda I - A) = \lambda^2 - 5\lambda = 0,$$
so $c_0 = 0$ and $c_1 = -5$. Hence
$$A^2 = 5A = \begin{bmatrix} 15 & 30 \\ 5 & 10 \end{bmatrix}.$$
Multiplying by $A$,
$$A^3 = 5A^2 = 25A = \begin{bmatrix} 75 & 150 \\ 25 & 50 \end{bmatrix}, \qquad A^4 = 5A^3 = 125A = \begin{bmatrix} 375 & 750 \\ 125 & 250 \end{bmatrix},$$
$$\qquad A^5 = 5A^4 = 625A = \begin{bmatrix} 1875 & 3750 \\ 625 & 1250 \end{bmatrix}.$$
