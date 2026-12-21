---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-supp6"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q44.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 414 / book p. 400)"
rubric_files: []
has_diagram: false
---

## Problem

8. Find a weighted Euclidean inner product on $R^n$ such that the vectors
$$\begin{aligned} \mathbf{v}_1 &= (1, 0, 0, \dots, 0) \\ \mathbf{v}_2 &= (0, \sqrt{2}, 0, \dots, 0) \\ \mathbf{v}_3 &= (0, 0, \sqrt{3}, \dots, 0) \\ &\vdots \\ \mathbf{v}_n &= (0, 0, 0, \dots, \sqrt{n}) \end{aligned}$$
form an orthonormal set.

## Hint

For a weighted inner product $\langle \mathbf{u}, \mathbf{v}\rangle = \sum w_k u_k v_k$, orthonormality of $\mathbf{v}_k = \sqrt{k}\,\mathbf{e}_k$ forces $w_k k = 1$.

## Solution

A weighted Euclidean inner product has the form
$$\langle \mathbf{u}, \mathbf{v}\rangle = w_1u_1v_1 + w_2u_2v_2 + \cdots + w_nu_nv_n, \qquad w_k > 0.$$
Since $\mathbf{v}_k = \sqrt{k}\,\mathbf{e}_k$, the vectors are mutually orthogonal automatically, and
$$\langle \mathbf{v}_k, \mathbf{v}_k\rangle = w_k(\sqrt{k})^2 = k\,w_k.$$
This equals 1 exactly when $w_k = 1/k$. Thus
$$\langle \mathbf{u}, \mathbf{v}\rangle = u_1v_1 + \frac{u_2v_2}{2} + \frac{u_3v_3}{3} + \cdots + \frac{u_nv_n}{n}.$$
