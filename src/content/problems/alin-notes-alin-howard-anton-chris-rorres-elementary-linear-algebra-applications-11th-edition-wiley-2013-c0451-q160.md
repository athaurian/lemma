---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q160.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

21. (Calculus required) Devise a method for using matrix multiplication to differentiate functions in the vector space $\operatorname{span}\{1, \sin(x), \cos(x), \sin(2x), \cos(2x)\}$. Use your method to find the derivative of $3 - 4\sin(x) + \sin(2x) + 5\cos(2x)$.

## Hint

Write each function as a coordinate vector in the ordered basis $B = \{1, \sin x, \cos x, \sin 2x, \cos 2x\}$, and build the matrix whose columns are the coordinate vectors of the derivatives of the basis elements.

## Solution

Take the ordered basis $B = \{1, \sin x, \cos x, \sin 2x, \cos 2x\}$. The derivative is linear on this space, so it is represented by the matrix $D$ whose $j$-th column is the coordinate vector of the derivative of the $j$-th basis element:
- $D(1) = 0$
- $D(\sin x) = \cos x$
- $D(\cos x) = -\sin x$
- $D(\sin 2x) = 2\cos 2x$
- $D(\cos 2x) = -2\sin 2x$

Hence
$$D = \begin{bmatrix} 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & -1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & -2 \\ 0 & 0 & 0 & 2 & 0 \end{bmatrix}.$$
To differentiate a function, write its coordinate vector, then multiply by $D$ and read the result back. For $f = 3 - 4\sin x + \sin 2x + 5\cos 2x$ the coordinate vector is
$$\begin{bmatrix} 3 \\ -4 \\ 0 \\ 1 \\ 5 \end{bmatrix},$$
and
$$D\begin{bmatrix} 3 \\ -4 \\ 0 \\ 1 \\ 5 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ -4 \\ -10 \\ 2 \end{bmatrix}.$$
So $f'(x) = -4\cos x - 10\sin 2x + 2\cos 2x$, which agrees with differentiating term by term.
