---
id: "dm2-preclass-quiz-12-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-12"
question_number: 1
question_label: "1"
points: 25
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 12_ Attempt review.pdf (p. 2)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (25.00/25.00, overall grade 100.00/100.00)."
  - "Guided fill-in. The attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-12-q01-fig1.tex) and compared against the source render."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan graf $G$ berikut.

![Graph G on five vertices: a, b, c, d at the corners of a square and e at the centre, with every corner joined to its two square neighbours and to e](/diagrams/dm2-preclass-quiz-12-q01-fig1.svg)

- Pada graf $G$ terdapat [Blank] verteks berderajat genap dan [Blank] verteks berderajat ganjil.
- Berdasarkan teorema untuk multigraf terhubung, graf $G$ [Blank] lintasan euler dan [Blank] sirkuit euler.
- Graf $G$ memiliki sebanyak [Blank] verteks, dengan derajat masing-masing verteks adalah $deg(a) =$ [Blank], $deg(b) =$ [Blank], $deg(c) =$ [Blank], $deg(d) =$ [Blank], dan $deg(e) =$ [Blank]. Berikut ini jumlahan derajat antara setiap **dua vertex yang tidak bertetangga**.
  - $deg(a) + deg(d) =$ [Blank]
  - $deg(b) + deg(c) =$ [Blank]
- Berdasarkan **Teorema Ore**, [Blank] disimpulkan bahwa graf $G$ **memiliki** sirkuit hamilton.
- Berdasarkan **Teorema Dirac**, [Blank] disimpulkan bahwa graf $G$ **memiliki** sirkuit hamilton.

## Hint

Count the edges at each vertex first. Euler's theorems depend on the number of odd-degree vertices, while Ore and Dirac compare degree sums of non-adjacent pairs and the minimum degree with the number of vertices.

## Solution

Every corner of the square is joined to its two square neighbours and to the centre, and the centre $e$ is joined to all four corners, so

$$deg(a) = deg(b) = deg(c) = deg(d) = 3, \qquad deg(e) = 4.$$

The degree sum is $3+3+3+3+4 = 16 = 2 \cdot 8$, so the graph has 8 edges.

- **Even and odd degrees:** only $e$ has even degree (4), and $a, b, c, d$ are odd. That gives 1 even-degree vertex and 4 odd-degree vertices.
- **Euler path and circuit:** a connected multigraph has an Euler circuit exactly when every vertex has even degree, and an Euler path but no Euler circuit exactly when exactly two vertices have odd degree. With four odd vertices the graph has neither, so both blanks read "tidak memiliki".
- **Degrees:** the graph has 5 vertices with degrees $3, 3, 3, 3, 4$.
- **Ore's theorem:** the only non-adjacent pairs are $\{a,d\}$ and $\{b,c\}$, and $deg(a)+deg(d) = deg(b)+deg(c) = 6 \ge 5 = n$. The condition is satisfied, so Ore's theorem concludes that a Hamilton circuit exists. One is $a \to b \to d \to c \to e \to a$.
- **Dirac's theorem:** the minimum degree is 3 and $n/2 = 2.5$, so every vertex has degree at least $n/2$. Dirac's theorem also concludes that a Hamilton circuit exists.

## Rubric Notes

Point weight printed in the source: 25.00, attempt scored 25.00/25.00 (Question 1, state Correct).

Accepted values (every blank in the review is marked correct), in reading order:

| Blank | Accepted value |
| --- | --- |
| even-degree vertex count | 1 |
| odd-degree vertex count | 4 |
| graph G, Euler path | tidak memiliki |
| graph G, Euler circuit | tidak memiliki |
| vertex count | 5 |
| $deg(a)$, $deg(b)$, $deg(c)$, $deg(d)$, $deg(e)$ | 3, 3, 3, 3, 4 |
| $deg(a)+deg(d)$ | 6 |
| $deg(b)+deg(c)$ | 6 |
| Ore's theorem | dapat |
| Dirac's theorem | dapat |

Every value was re-derived from the graph, and exhaustive search in Python found the Hamilton circuit.
