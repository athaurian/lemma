---
id: "dm2-preclass-quiz-13-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 2
question_label: "2"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "sama"
  - "Tak dapat disimpulkan"
  - "sama"
  - "Tak dapat disimpulkan"
  - "sama"
  - "sama"
  - "sama"
  - "sama"
  - "Tak dapat disimpulkan"
  - "u1,u4,u7,u8"
  - "u2"
  - "2"
  - "u3"
  - "3"
  - "u6"
  - "3"
  - "u6"
  - "3"
  - "v1,v3,v7,v8"
  - "v2"
  - "3"
  - "v2"
  - "3"
  - "v6"
  - "3"
  - "v6"
  - "3"
  - "berbeda"
  - "Tidak"
  - "tak isomorfik"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "The two graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q02-fig1.tex) and compared against the source crops."
  - "Dropdown and text blanks are MathJax elements without a text layer. The filled values were read from the 150 DPI render and the answers come from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

![Two graphs G1 and G2, each an 8-vertex chain with two pendant vertices](/diagrams/dm2-preclass-quiz-13-q02-fig1.svg)

Perhatikan dua graf di atas: $G_1 = (V_1, E_1)$ pada gambar atas dan $G_2 = (V_2, E_2)$ pada gambar bawah.

- Banyaknya verteks $G_1$ dan $G_2$ adalah [Blank].
  Dari sini, apakah kedua graf isomorfik? [Blank].
- $G_1$ dan $G_2$ memiliki jumlah sisi yang [Blank].
  Berdasarkan fakta ini, apakah kedua graf isomorfik? [Blank].
- Banyaknya verteks berderajat 1 pada $G_1$ and pada $G_2$ adalah [Blank].
  Banyaknya verteks berderajat 2 pada $G_1$ and pada $G_2$ adalah [Blank].
  Banyaknya verteks berderajat 3 pada $G_1$ and pada $G_2$ adalah [Blank].
  Banyaknya verteks berderajat $k$ pada $G_1$ dan pada $G_2$, dengan $k \notin \{1,2,3\}$, adalah [Blank].
  Berdasarkan fakta ini, apakah kedua graf isomorfik? [Blank].
- Perhatikan semua verteks berderajat 1 pada kedua graf, lalu perhatikan pula tetangga verteks tersebut (masing-masing hanya ada satu)
  - Pada $G_1$:
    - Verteks-verteks berderajat 1 pada $G_1$ adalah [Blank]. Berikan jawaban dalam bentuk daftar yang terurut secara alfabetis dan dipisahkan dengan koma.
    - Satu-satunya tetangga sejati dari verteks ke-1 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
    - Satu-satunya tetangga sejati dari verteks ke-2 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
    - Satu-satunya tetangga sejati dari verteks ke-3 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
    - Satu-satunya tetangga sejati dari verteks ke-4 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
  - Pada $G_2$:
    - Verteks-verteks berderajat 1 pada $G_2$ adalah [Blank]. Berikan jawaban dalam bentuk daftar yang terurut secara alfabetis dan dipisahkan dengan koma.
    - Satu-satunya tetangga sejati dari verteks ke-1 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
    - Satu-satunya tetangga sejati dari verteks ke-2 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
    - Satu-satunya tetangga sejati dari verteks ke-3 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
    - Satu-satunya tetangga sejati dari verteks ke-4 dalam daftar tersebut adalah [Blank], yang memiliki derajat [Blank].
  - Maka, banyaknya verteks berderajat 1 yang memiliki tetangga berderajat 2 [Blank] antara $G_1$ dan $G_2$.
  - Dengan demikian, dapatkah kita konstruksikan sebuah isomorfisme antara $G_1$ dan $G_2$? [Blank].
  - Jadi, dapat kita simpulkan bahwa $G_1$ bersifat [Blank] dengan $G_2$.

## Hint

Equal vertex counts, equal edge counts, and even equal degree sequences are necessary conditions only: they can never prove that two graphs are isomorphic. Look for a finer invariant, such as what the leaves are attached to.

## Solution

Write out both graphs.

- $G_1$: the chain $u_1 - u_2 - u_3 - u_5 - u_6 - u_8$, with the pendant vertex $u_4$ attached to $u_3$ and the pendant vertex $u_7$ attached to $u_6$.
- $G_2$: the chain $v_1 - v_2 - v_4 - v_5 - v_6 - v_8$, with the pendant vertex $v_3$ attached to $v_2$ and the pendant vertex $v_7$ attached to $v_6$.

Both have 8 vertices and 7 edges, and the same degree counts: four vertices of degree 1, two of degree 2, two of degree 3, none of any other degree. So every one of those invariants agrees, and each of them alone leaves isomorphism undecided ("Tak dapat disimpulkan").

The finer invariant is the degree of the unique neighbor of each leaf.

- $G_1$: $u_1 \to u_2$ (degree 2), $u_4 \to u_3$ (degree 3), $u_7 \to u_6$ (degree 3), $u_8 \to u_6$ (degree 3). One leaf has a degree-2 neighbor.
- $G_2$: $v_1 \to v_2$ (degree 3), $v_3 \to v_2$ (degree 3), $v_7 \to v_6$ (degree 3), $v_8 \to v_6$ (degree 3). No leaf has a degree-2 neighbor.

The counts are 1 and 0, which differ, so no isomorphism can exist. Equivalently, the two degree-3 vertices are at distance 2 in $G_1$ ($u_3 - u_5 - u_6$) but at distance 3 in $G_2$ ($v_2 - v_4 - v_5 - v_6$).

This illustrates the graph invariant idea: isomorphic graphs must share every invariant, so one invariant with different values is enough to rule an isomorphism out.

## Rubric Notes

Point weight printed in the source: Question 2, Mark 15.00 out of 15.00 (Correct).

Official answers in the review, in reading order: sama, Tak dapat disimpulkan, sama, Tak dapat disimpulkan, sama, sama, sama, sama, Tak dapat disimpulkan, u1,u4,u7,u8, u2, 2, u3, 3, u6, 3, u6, 3, v1,v3,v7,v8, v2, 3, v2, 3, v6, 3, v6, 3, berbeda, Tidak, tak isomorfik.

All degree counts and the non-isomorphism were re-checked with Python.
