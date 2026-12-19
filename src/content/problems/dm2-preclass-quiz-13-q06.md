---
id: "dm2-preclass-quiz-13-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 6
question_label: "6"
points: 16
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "4"
  - "2"
  - "4"
  - "3"
  - "4"
  - "2"
  - "4"
  - "3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 correct (16.00/16.00, overall grade 100.00/100.00)."
  - "The eight graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q06-fig1.tex to fig8.tex) and compared against the source crops. Items 5-8 repeat items 1-4, in the source with a colouring that shows the official answer."
  - "The text blanks are MathJax dropdowns without a text layer. The filled values were read from the 150 DPI render and the answers come from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Pewarnaan graf (*graph coloring*) adalah permasalahan pewarnaan setiap vertex pada suatu graf sedemikian hingga tidak ada dua vertex bertetangga yang memiliki warna yang sama. Bilangan kromatik (*chromatic number*) menyatakan jumlah warna minimal yang diperlukan untuk mewarnai sebuah graf.

Tentukan bilangan kromatik setiap graf berikut.

1. ![Graph with 7 vertices a to g](/diagrams/dm2-preclass-quiz-13-q06-fig1.svg)
   Bilangan kromatiknya: [Blank]
2. ![Hexagonal 6-vertex graph with a vertical edge and two diagonals](/diagrams/dm2-preclass-quiz-13-q06-fig2.svg)
   Bilangan kromatiknya: [Blank]
3. ![Graph with 5 vertices v1 to v5](/diagrams/dm2-preclass-quiz-13-q06-fig3.svg)
   Bilangan kromatiknya: [Blank]
4. ![Pentagram on vertices v1 to v5](/diagrams/dm2-preclass-quiz-13-q06-fig4.svg)
   Bilangan kromatiknya: [Blank]
5. ![Graph with 7 vertices a to g](/diagrams/dm2-preclass-quiz-13-q06-fig5.svg)
   Bilangan kromatiknya [Blank]
6. ![Hexagonal 6-vertex graph with a vertical edge and two diagonals](/diagrams/dm2-preclass-quiz-13-q06-fig6.svg)
   Bilangan kromatiknya [Blank]
7. ![Graph with 5 vertices v1 to v5](/diagrams/dm2-preclass-quiz-13-q06-fig7.svg)
   Bilangan kromatiknya [Blank]
8. ![Pentagram on vertices v1 to v5](/diagrams/dm2-preclass-quiz-13-q06-fig8.svg)
   Bilangan kromatiknya [Blank]

## Hint

A clique of size $k$ forces at least $k$ colours, and an explicit colouring with $k$ colours shows that $k$ suffice. Odd cycles need 3 colours, and bipartite graphs need only 2.

## Solution

1. The four vertices $c$, $d$, $e$, $f$ are pairwise adjacent, so they form a $K_4$ and at least 4 colours are required. The colouring $a,c = 1$, $b,d = 2$, $e,g = 3$, $f = 4$ is valid, which gives exactly 4.
2. The graph is $K_{3,3}$ with the parts $\{$top, lower-left, lower-right$\}$ and $\{$upper-left, upper-right, bottom$\}$, so 2 colours suffice and, since it has edges, 2 are needed. Chromatic number 2.
3. The vertices $v_1$, $v_3$, $v_4$, $v_5$ are pairwise adjacent, so they form a $K_4$ and at least 4 colours are required. The colouring $v_1,v_2 = 1$, $v_3 = 2$, $v_4 = 3$, $v_5 = 4$ is valid, which gives exactly 4.
4. The pentagram is a 5-cycle and an odd cycle requires 3 colours, while alternating two colours and using the third once shows that 3 suffice. Chromatic number 3.
5. Same graph as item 1: 4.
6. Same graph as item 2: 2.
7. Same graph as item 3: 4.
8. Same graph as item 4: 3.

## Rubric Notes

Point weight printed in the source: Question 6, Mark 16.00 out of 16.00 (Correct).

Official answers in the review, in order: 4, 2, 4, 3, 4, 2, 4, 3.

All eight chromatic numbers were re-checked with Python by brute force over colourings.
