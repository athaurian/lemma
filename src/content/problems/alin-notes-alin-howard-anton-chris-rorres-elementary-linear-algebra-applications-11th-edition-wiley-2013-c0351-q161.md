---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 51
question_label: "51"
language: "en"
topics:
  - "inner-product-spaces"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q161.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

51. Let $T_A: R^2 \to R^2$ be multiplication by
$$A = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$$
and let $x = (1, 1)$.

(a) Assuming that $R^2$ has the Euclidean inner product, find all vectors $v$ in $R^2$ such that $\langle x, v\rangle = \langle T_A(x), T_A(v)\rangle$.

(b) Assuming that $R^2$ has the weighted Euclidean inner product $\langle u, v\rangle = 2u_1v_1 + 3u_2v_2$, find all vectors $v$ in $R^2$ such that $\langle x, v\rangle = \langle T_A(x), T_A(v)\rangle$.

## Hint

Compute $T_A(x) = Ax$ and $T_A(v) = Av$ first, then impose the equation with each inner product.

## Solution

First $T_A(x) = Ax = (1 + 1, -1 + 1) = (2, 0)$. For $v = (v_1, v_2)$,
$$T_A(v) = Av = (v_1 + v_2, -v_1 + v_2).$$

(a) With the Euclidean inner product, $\langle x, v\rangle = v_1 + v_2$ and
$$\langle T_A(x), T_A(v)\rangle = 2(v_1 + v_2) + 0(-v_1 + v_2) = 2(v_1 + v_2).$$
The equation $v_1 + v_2 = 2(v_1 + v_2)$ is equivalent to $v_1 + v_2 = 0$. Hence all solutions are
$$v = (t, -t), \quad t \in R.$$

(b) With the weighted inner product, $\langle x, v\rangle = 2v_1 + 3v_2$ and
$$\langle T_A(x), T_A(v)\rangle = 2(2)(v_1 + v_2) + 3(0)(-v_1 + v_2) = 4(v_1 + v_2).$$
The equation $2v_1 + 3v_2 = 4v_1 + 4v_2$ is equivalent to $2v_1 + v_2 = 0$, that is, $v_2 = -2v_1$. Hence all solutions are
$$v = (t, -2t), \quad t \in R.$$
