---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the matrices
$$A = \begin{bmatrix} a & b \\ 0 & c \end{bmatrix} \quad \text{and} \quad B = \begin{bmatrix} d & e \\ 0 & f \end{bmatrix}$$
commute if and only if
$$\begin{vmatrix} b & a-c \\ e & d-f \end{vmatrix} = 0.$$

## Hint

Compute $AB$ and $BA$ and compare entries. The two products agree in every entry except possibly the $(1,2)$ entry.

## Solution

Multiplying,

$$AB = \begin{bmatrix} ad & ae+bf \\ 0 & cf \end{bmatrix}, \qquad BA = \begin{bmatrix} da & db+ec \\ 0 & fc \end{bmatrix}.$$

Since $ad = da$ and $cf = fc$, the matrices commute exactly when

$$ae + bf = db + ec,$$

that is, when

$$e(a - c) - b(d - f) = 0.$$

The determinant in the statement is

$$\begin{vmatrix} b & a-c \\ e & d-f \end{vmatrix} = b(d - f) - e(a - c),$$

which is the negative of the left-hand side above. Hence $AB = BA$ if and only if this determinant is $0$.
