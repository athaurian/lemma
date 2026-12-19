---
id: "dm2-preclass-quiz-13-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "$G' = (V', E')$ dengan $V' = \\{a,b,c,d,e,f\\}$ dan $E' = \\{\\{a,b\\},\\{a,c\\},\\{a,e\\},\\{b,c\\},\\{b,f\\},\\{c,d\\},\\{d,e\\},\\{d,f\\},\\{e,f\\}\\}$"
  - key: "2"
    text: "$G' = (V', E')$ dengan $V' = \\{a,b,c,d,e,f\\}$ dan $E' = \\{\\{b,a\\},\\{c,a\\},\\{c,b\\},\\{d,c\\},\\{e,a\\},\\{e,d\\},\\{f,b\\},\\{f,c\\},\\{f,d\\}\\}$"
  - key: "3"
    text: "$G' = (V', E')$ dengan $V' = \\{a,b,c,d,e,f\\}$ dan $E' = \\{\\{a,c\\},\\{a,d\\},\\{a,e\\},\\{b,d\\},\\{b,e\\},\\{b,f\\},\\{c,e\\},\\{c,f\\},\\{d,f\\}\\}$"
correct_choice:
  - "1"
  - "3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "Multiple-select. The three options share the printed label 'Graf G' = (V', E') yang mana' and are distinguished only by their vertex and edge sets, which were read from the 150 DPI render."
  - "The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Andaikan $G = (V,E)$ sebuah graf takberarah dengan

- $V = \{1,2,3,4,5,6\}$
- $E = \{\{1,3\},\{1,4\},\{1,5\},\{2,4\},\{2,5\},\{2,6\},\{3,5\},\{3,6\},\{4,6\}\}$

Manakah di antara graf-graf berikut yang isomorfik dengan $G$?

Select one or more:

1. Graf $G' = (V', E')$ yang mana
   - $V' = \{a,b,c,d,e,f\}$
   - $E' = \{\{a,b\},\{a,c\},\{a,e\},\{b,c\},\{b,f\},\{c,d\},\{d,e\},\{d,f\},\{e,f\}\}$
2. Graf $G' = (V', E')$ yang mana
   - $V' = \{a,b,c,d,e,f\}$
   - $E' = \{\{b,a\},\{c,a\},\{c,b\},\{d,c\},\{e,a\},\{e,d\},\{f,b\},\{f,c\},\{f,d\}\}$
3. Graf $G' = (V', E')$ yang mana
   - $V' = \{a,b,c,d,e,f\}$
   - $E' = \{\{a,c\},\{a,d\},\{a,e\},\{b,d\},\{b,e\},\{b,f\},\{c,e\},\{c,f\},\{d,f\}\}$

## Hint

An isomorphism preserves the degree of every vertex. Check the degree sequence first, then try to match the triangles.

## Solution

The graph $G$ is 3-regular: every vertex is incident to exactly three of the nine edges. It contains the triangles $\{1,3,5\}$ and $\{2,4,6\}$, and the remaining edges $\{1,4\}$, $\{2,5\}$ and $\{3,6\}$ pair the two triangles.

- Option 1: also 3-regular, with triangles $\{a,b,c\}$ and $\{d,e,f\}$. The map $1 \to a$, $3 \to b$, $5 \to c$, $4 \to e$, $2 \to d$, $6 \to f$ sends each edge of $G$ to an edge of this graph, so it is isomorphic.
- Option 2: not 3-regular, since vertex $c$ has degree 4 (it meets $a$, $b$, $d$ and $f$) while $e$ has degree 2 ($a$ and $d$), so its degree sequence differs and it is not isomorphic.
- Option 3: also 3-regular, with triangles $\{a,c,e\}$ and $\{b,d,f\}$. The map $1 \to a$, $3 \to c$, $5 \to e$, $2 \to b$, $4 \to d$, $6 \to f$ sends each edge of $G$ to an edge of this graph, so it is isomorphic.

Hence the isomorphic graphs are options 1 and 3.

## Rubric Notes

Point weight printed in the source: Question 5, Mark 15.00 out of 15.00 (Correct).

Official correct answers in the review: the first option and the third option, that is, the graphs with edge sets $\{\{a,b\},\{a,c\},\{a,e\},\{b,c\},\{b,f\},\{c,d\},\{d,e\},\{d,f\},\{e,f\}\}$ and $\{\{a,c\},\{a,d\},\{a,e\},\{b,d\},\{b,e\},\{b,f\},\{c,e\},\{c,f\},\{d,f\}\}$.

All three options were re-checked with Python: options 1 and 3 are isomorphic to $G$, option 2 is not.
