---
id: "alin-worksheet-npc-asistensi-prauas-q02"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 2
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\langle u,v \rangle = u_1v_1+u_2v_2+u_3v_3+u_4v_4$'
  - key: "b"
    text: '$\langle u,v \rangle = 2u_1v_1+7u_2v_2+u_3v_3+5u_4v_4-u_5v_5$'
  - key: "c"
    text: '$\langle u,v \rangle = -4u_1v_1+3u_2v_2+6u_3v_3+15u_4v_4+2u_5v_5$'
  - key: "d"
    text: '$\langle u,v \rangle = 12u_1v_1+25u_2v_2+u_3v_3+9u_4v_4+3u_5v_5$'
correct_choice: "d"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Berikut ini yang merupakan fungsi hasil kali dalam di $\mathbb{R}^5$ adalah

a. $\langle u,v \rangle = u_1v_1+u_2v_2+u_3v_3+u_4v_4$

b. $\langle u,v \rangle = 2u_1v_1+7u_2v_2+u_3v_3+5u_4v_4-u_5v_5$

c. $\langle u,v \rangle = -4u_1v_1+3u_2v_2+6u_3v_3+15u_4v_4+2u_5v_5$

d. $\langle u,v \rangle = 12u_1v_1+25u_2v_2+u_3v_3+9u_4v_4+3u_5v_5$

## Hint

An inner product must be symmetric, linear in each slot, and positive definite: $\langle u,u \rangle \ge 0$, with equality only for $u = 0$. For a weighted dot product $\sum c_i u_i v_i$, every weight must be strictly positive.

## Solution

**Answer: d.** Each option has the form

$$\langle u,v \rangle = c_1u_1v_1 + c_2u_2v_2 + c_3u_3v_3 + c_4u_4v_4 + c_5u_5v_5,$$

which is symmetric and bilinear for any weights. Positive definiteness requires $\langle u,u \rangle = \sum c_i u_i^2 \ge 0$ for every $u$, with equality only when $u = 0$. This is true exactly when every $c_i > 0$:

- a: $c_5 = 0$. For $u = (0,0,0,0,1)$ we get $\langle u,u \rangle = 0$ although $u \neq 0$, which violates the positivity axiom.
- b: $c_5 = -1$. For $u = (0,0,0,0,1)$ we get $\langle u,u \rangle = -1 < 0$.
- c: $c_1 = -4$. For $u = (1,0,0,0,0)$ we get $\langle u,u \rangle = -4 < 0$.
- d: $c_i = 12, 25, 1, 9, 3$, all positive, which gives $\langle u,u \rangle = 12u_1^2 + 25u_2^2 + u_3^2 + 9u_4^2 + 3u_5^2 \ge 0$, with equality only when $u_1 = u_2 = u_3 = u_4 = u_5 = 0$.

## Rubric Notes

Official answer printed on p. 5: $\langle u,v \rangle = 12u_1v_1+25u_2v_2+u_3v_3+9u_4v_4+3u_5v_5$.
