---
id: "dm2-preclass-quiz-13-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 1
question_label: "1"
points: 10
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "bijektif"
  - "z"
  - "z"
  - "isomorfisme"
  - "v5"
  - "v2"
  - "v4"
  - "isomorfik"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (10.00/10.00, overall grade 100.00/100.00)."
  - "The two graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q01-fig1.tex) and compared against the source crops."
  - "The dropdown blanks are MathJax elements without a text layer. The filled values were read from the 150 DPI render and the answers come from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

![Two 5-vertex graphs: G1 drawn as a pentagon and G2 drawn as a pentagram](/diagrams/dm2-preclass-quiz-13-q01-fig1.svg)

Diberikan dua graf di atas: $G_1 = (V_1, E_1)$ di gambar kiri dan $G_2 = (V_2, E_2)$ di gambar kanan.

Kita dapat mengkonstruksi sebuah fungsi $f$ dari $V_1$ ke $V_2$ dan dari $E_1$ ke $E_2$ sedemikian hingga:

- $f$ bersifat [Blank];
- untuk setiap sisi $\{w,x\} \in E_1$ and $\{y,z\} \in E_2$, $f(\{w,x\}) = \{y,z\}$ jika dan hanya jika $f(w) = y$ dan $f(x) =$ [Blank], atau $f(w) =$ [Blank] dan $f(x) = y$

Fungsi $f$ tersebut disebut sebagai suatu [Blank] dari $G_1$ ke $G_2$.

Dengan demikian, untuk contoh $G_1$ dan $G_2$ di atas, kita dapat konstruksikan $f$ yang memenuhi prasyarat di atas sebagai berikut:

- $f(u_1) = v_1$
- $f(u_2) = v_3$
- $f(u_3) =$ [Blank]
- $f(u_4) =$ [Blank]
- $f(u_5) =$ [Blank]

Jadi, $G_1$ bersifat [Blank] terhadap $G_2$.

## Hint

A pentagon and a pentagram are the same 5-cycle drawn differently. Start from the given images of $u_1$ and $u_2$ and match the remaining vertices by following the cycle order of neighbors.

## Solution

Both graphs are cycles of length 5. In $G_1$ the cycle is $u_1 - u_2 - u_3 - u_4 - u_5 - u_1$, with every vertex of degree 2. In $G_2$ the five edges are $\{v_1,v_3\}$, $\{v_3,v_5\}$, $\{v_5,v_2\}$, $\{v_2,v_4\}$ and $\{v_4,v_1\}$, so the cycle is $v_1 - v_3 - v_5 - v_2 - v_4 - v_1$.

The given partial map is $f(u_1) = v_1$ and $f(u_2) = v_3$. The neighbor of $u_1$ other than $u_2$ is $u_5$, and the neighbor of $v_1$ other than $v_3$ is $v_4$. Therefore $f(u_5) = v_4$. Continuing along the cycle, $u_3$ is the neighbor of $u_2$ other than $u_1$, while $v_5$ is the neighbor of $v_3$ other than $v_1$, so $f(u_3) = v_5$. The last vertex is $f(u_4) = v_2$, and indeed $\{u_3,u_4\}$ and $\{u_4,u_5\}$ map onto the edges $\{v_5,v_2\}$ and $\{v_2,v_4\}$.

This bijection maps every edge to an edge, which makes it an isomorphism. The edge condition in the statement says precisely that $f(\{w,x\}) = \{y,z\}$ is true exactly when the endpoints are matched in one order or the other, which is why the second and third blanks are both $z$.

## Rubric Notes

Point weight printed in the source: Question 1, Mark 10.00 out of 10.00 (Correct).

Official answers in the review, all marked correct: bijektif, $z$, $z$, isomorfisme, $v_5$, $v_2$, $v_4$, isomorfik.

The two graphs were checked with Python: both are $C_5$ and the map above is an explicit isomorphism.
