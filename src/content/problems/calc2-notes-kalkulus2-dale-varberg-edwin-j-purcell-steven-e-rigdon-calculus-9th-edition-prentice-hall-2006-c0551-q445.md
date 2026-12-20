---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q445"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 32
question_label: "11.4 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove the left distributive law,

$$\mathbf{u}\times(\mathbf{v} + \mathbf{w}) = (\mathbf{u}\times\mathbf{v}) + (\mathbf{u}\times\mathbf{w}).$$

## Hint

Write out the determinants component by component.

## Solution

Write $\mathbf{u} = \langle u_1, u_2, u_3\rangle$, $\mathbf{v} = \langle v_1, v_2, v_3\rangle$, and $\mathbf{w} = \langle w_1, w_2, w_3\rangle$. The first component of the left side is

$$u_2(v_3 + w_3) - u_3(v_2 + w_2) = (u_2v_3 - u_3v_2) + (u_2w_3 - u_3w_2),$$

which is exactly the sum of the first components of $\mathbf{u}\times\mathbf{v}$ and $\mathbf{u}\times\mathbf{w}$. The second and third components work the same way:

$$u_3(v_1 + w_1) - u_1(v_3 + w_3) = (u_3v_1 - u_1v_3) + (u_3w_1 - u_1w_3),$$
$$u_1(v_2 + w_2) - u_2(v_1 + w_1) = (u_1v_2 - u_2v_1) + (u_1w_2 - u_2w_1).$$

Hence the two sides are equal componentwise.
