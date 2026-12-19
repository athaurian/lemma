---
id: "dm2-preclass-quiz-09-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$a$"
  - key: "b"
    text: "$b$"
  - key: "c"
    text: "$c$"
  - key: "d"
    text: "$d$"
  - key: "e"
    text: "$e$"
  - key: "f"
    text: "$f$"
  - key: "g"
    text: "$g$"
correct_choice:
  - "d"
  - "e"
  - "f"
  - "g"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (p. 7)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "The Hasse diagram is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-09-q06-fig1.tex) and compared against the source crop."
  - "The element labels a-g are MathJax figures, recovered from the PDF structure tree alt text and checked against 200 DPI renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan diagram Hasse yang merepresentasikan sebuah poset berikut.

![Hasse diagram of the poset (S, R)](/diagrams/dm2-preclass-quiz-09-q06-fig1.svg)

Diagram Hasse tersebut akan membentuk daftar pasangan $(x,y)$ di mana $x,y \in S$ dan $xRy$.

Jika $x = g$, elemen mana saja yang dapat memenuhi nilai $y$?

Pilihlah semua elemen yang memenuhi.

Select one or more:

- $a$
- $b$
- $c$
- $d$
- $e$
- $f$
- $g$

## Hint

In a Hasse diagram the order runs upward along the edges, so $xRy$ means an upward path leads from $x$ to $y$. Fix $x = g$ and collect every element reachable from $g$ going up, including $g$ itself.

## Solution

The diagram has the covering relations $a \prec g$, $b \prec g$, $c \prec g$, $g \prec d$, $g \prec e$ and $g \prec f$. Taking the transitive closure, the elements above $g$ are $g$, $d$, $e$ and $f$, while $a$, $b$ and $c$ lie below $g$.

With $x = g$, the pairs $(g,y)$ in $R$ are exactly those with $y \in \{d,e,f,g\}$.

## Rubric Notes

Point weight printed in the source: Question 6, Mark 15.00 out of 15.00 (Correct).

Official correct answers (verbatim from the review): $d$, $e$, $f$, $g$.
