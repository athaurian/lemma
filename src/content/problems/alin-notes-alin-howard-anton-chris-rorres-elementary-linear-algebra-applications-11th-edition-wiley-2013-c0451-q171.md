---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q171.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

5. Let $T : \mathbb{R}^2 \to \mathbb{R}^3$ be defined by
$$T\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{bmatrix} x_1 + 2x_2 \\ -x_1 \\ 0 \end{bmatrix}$$

(a) Find the matrix $[T]_{B',B}$ relative to the bases $B = \{u_1, u_2\}$ and $B' = \{v_1, v_2, v_3\}$, where
$$u_1 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \quad u_2 = \begin{bmatrix} -2 \\ 4 \end{bmatrix}$$
$$v_1 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}, \quad v_2 = \begin{bmatrix} 2 \\ 2 \\ 0 \end{bmatrix}, \quad v_3 = \begin{bmatrix} 3 \\ 0 \\ 0 \end{bmatrix}$$

(b) Verify that Formula (5) holds for every vector in $\mathbb{R}^2$.

## Hint

Compute $T(u_1)$ and $T(u_2)$ and express each in the basis $B'$ by solving a small triangular system, since $v_3$ has only a first component and $v_2$ has a zero third component. Formula (5) is $[T(x)]_{B'} = [T]_{B',B}[x]_B$.

## Solution

(a) $T(u_1) = (7, -1, 0)$ and $T(u_2) = (6, 2, 0)$. Writing $c_1v_1 + c_2v_2 + c_3v_3 = (y_1, y_2, y_3)$ gives $c_1 = y_3$, $c_2 = (y_2 - y_3)/2$, $c_3 = (y_1 - 2c_2 - c_1)/3$. Hence
$$[T(u_1)]_{B'} = \begin{bmatrix} 0 \\ -1/2 \\ 8/3 \end{bmatrix}, \qquad [T(u_2)]_{B'} = \begin{bmatrix} 0 \\ 1 \\ 4/3 \end{bmatrix}, \qquad [T]_{B',B} = \begin{bmatrix} 0 & 0 \\ -1/2 & 1 \\ 8/3 & 4/3 \end{bmatrix}.$$

(b) For $x = (x_1, x_2)$ we have $[x]_B = \begin{bmatrix} (2x_1 + x_2)/5 \\ (x_2 - 3x_1)/10 \end{bmatrix}$, so
$$[T]_{B',B}[x]_B = \begin{bmatrix} 0 \\ -\frac{1}{2} \cdot \frac{2x_1 + x_2}{5} + \frac{x_2 - 3x_1}{10} \\ \frac{8}{3} \cdot \frac{2x_1 + x_2}{5} + \frac{4}{3} \cdot \frac{x_2 - 3x_1}{10} \end{bmatrix} = \begin{bmatrix} 0 \\ -x_1/2 \\ (2/3)(x_1 + x_2) \end{bmatrix}.$$
Directly, $T(x) = (x_1 + 2x_2, -x_1, 0) = 0v_1 - \frac{x_1}{2}v_2 + \frac{2}{3}(x_1 + x_2)v_3$, so $[T(x)]_{B'}$ is the same vector. Formula (5) holds for every $x$.
