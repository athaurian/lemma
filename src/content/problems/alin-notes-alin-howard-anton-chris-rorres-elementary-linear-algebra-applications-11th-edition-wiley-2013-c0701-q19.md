---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.19 (Warps and Morphs)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1019"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 718 / book p. 704)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the vector $\mathbf{v}$ is a convex combination of the vectors $\mathbf{v}_1$, $\mathbf{v}_2$, and $\mathbf{v}_3$. Do this by solving Equations (1) and (3) for $c_1$, $c_2$, and $c_3$ and ascertaining whether these coefficients are nonnegative.

(a) $\mathbf{v} = \begin{bmatrix} 3 \\ 3 \end{bmatrix}$, $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$

(b) $\mathbf{v} = \begin{bmatrix} 2 \\ 4 \end{bmatrix}$, $\mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 4 \\ 2 \end{bmatrix}$

(c) $\mathbf{v} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$, $\mathbf{v}_1 = \begin{bmatrix} 3 \\ 3 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} -2 \\ -2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 3 \\ 0 \end{bmatrix}$

(d) $\mathbf{v} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, $\mathbf{v}_1 = \begin{bmatrix} 3 \\ 3 \end{bmatrix}$, $\mathbf{v}_2 = \begin{bmatrix} -2 \\ -2 \end{bmatrix}$, $\mathbf{v}_3 = \begin{bmatrix} 3 \\ 0 \end{bmatrix}$

## Hint

Solve $\mathbf{v} = c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3$ together with $c_1+c_2+c_3 = 1$, then check the signs of the coefficients.

## Solution

(a) Solving gives $c_1 = \frac{1}{5}$, $c_2 = \frac{2}{5}$, $c_3 = \frac{2}{5}$. All are nonnegative, so $\mathbf{v}$ is a convex combination:
$$\mathbf{v} = \frac{1}{5}\mathbf{v}_1 + \frac{2}{5}\mathbf{v}_2 + \frac{2}{5}\mathbf{v}_3.$$

(b) The solution is $c_1 = \frac{2}{5}$, $c_2 = \frac{4}{5}$, $c_3 = -\frac{1}{5}$. Since $c_3 < 0$, $\mathbf{v}$ is not a convex combination of the three vectors.

(c) The solution is $c_1 = \frac{2}{5}$, $c_2 = \frac{3}{5}$, $c_3 = 0$. All are nonnegative, so
$$\mathbf{v} = \frac{2}{5}\mathbf{v}_1 + \frac{3}{5}\mathbf{v}_2 + 0\mathbf{v}_3.$$

(d) The solution is $c_1 = \frac{4}{15}$, $c_2 = \frac{2}{5}$, $c_3 = \frac{1}{3}$. All are nonnegative, so
$$\mathbf{v} = \frac{4}{15}\mathbf{v}_1 + \frac{2}{5}\mathbf{v}_2 + \frac{1}{3}\mathbf{v}_3.$$
