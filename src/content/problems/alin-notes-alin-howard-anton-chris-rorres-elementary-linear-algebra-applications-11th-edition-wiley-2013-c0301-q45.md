---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $S$ is a basis for a vector space $V$, then for any vectors $\mathbf{u}$ and $\mathbf{v}$ in $V$ and any scalar $k$, the following relationships hold.

(a) $(\mathbf{u} + \mathbf{v})_S = (\mathbf{u})_S + (\mathbf{v})_S$

(b) $(k\mathbf{u})_S = k(\mathbf{u})_S$

## Hint

Write $S = \{\mathbf{s}_1, \ldots, \mathbf{s}_n\}$ and use the coordinate vectors of $\mathbf{u}$ and $\mathbf{v}$ along $S$. Uniqueness of coordinates is Theorem 4.4.1.

## Solution

Let $S = \{\mathbf{s}_1, \mathbf{s}_2, \ldots, \mathbf{s}_n\}$ be a basis of $V$. Write

$$\mathbf{u} = a_1 \mathbf{s}_1 + \cdots + a_n \mathbf{s}_n$$

and

$$\mathbf{v} = b_1 \mathbf{s}_1 + \cdots + b_n \mathbf{s}_n.$$

By Theorem 4.4.1 these representations are unique, so

$$(\mathbf{u})_S = \begin{bmatrix} a_1 \\ \vdots \\ a_n \end{bmatrix}, \qquad (\mathbf{v})_S = \begin{bmatrix} b_1 \\ \vdots \\ b_n \end{bmatrix}.$$

(a) Adding the two representations,

$$\mathbf{u} + \mathbf{v} = (a_1 + b_1)\mathbf{s}_1 + \cdots + (a_n + b_n)\mathbf{s}_n,$$

so

$$(\mathbf{u} + \mathbf{v})_S = \begin{bmatrix} a_1 + b_1 \\ \vdots \\ a_n + b_n \end{bmatrix} = \begin{bmatrix} a_1 \\ \vdots \\ a_n \end{bmatrix} + \begin{bmatrix} b_1 \\ \vdots \\ b_n \end{bmatrix} = (\mathbf{u})_S + (\mathbf{v})_S.$$

(b) Multiplying the representation of $\mathbf{u}$ by $k$,

$$k\mathbf{u} = (ka_1)\mathbf{s}_1 + \cdots + (ka_n)\mathbf{s}_n,$$

so

$$(k\mathbf{u})_S = \begin{bmatrix} ka_1 \\ \vdots \\ ka_n \end{bmatrix} = k\begin{bmatrix} a_1 \\ \vdots \\ a_n \end{bmatrix} = k(\mathbf{u})_S.$$
