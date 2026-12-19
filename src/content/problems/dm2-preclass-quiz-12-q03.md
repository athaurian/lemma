---
id: "dm2-preclass-quiz-12-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-12"
question_number: 3
question_label: "3"
points: 25
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 12_ Attempt review.pdf (pp. 6-7)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (25.00/25.00, overall grade 100.00/100.00)."
  - "Guided fill-in spanning pages 6 and 7. The attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-12-q03-fig1.tex) and compared against the source render."
  - "The Dirac sentence is at the top of page 7."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan graf $G$ berikut.

![Graph G with a, b, c on top and d, e below, with edges a-d, a-e, b-d, b-e, b-c, c-e](/diagrams/dm2-preclass-quiz-12-q03-fig1.svg)

- Pada graf $G$ terdapat [Blank] verteks berderajat genap dan [Blank] verteks berderajat ganjil.
- Berdasarkan teorema untuk multigraf terhubung, graf $G$ [Blank] lintasan euler dan [Blank] sirkuit euler.
- Graf $G$ memiliki sebanyak [Blank] verteks, dengan derajat masing-masing verteks adalah $deg(a) =$ [Blank], $deg(b) =$ [Blank], $deg(c) =$ [Blank], $deg(d) =$ [Blank], dan $deg(e) =$ [Blank]. Berikut ini jumlahan derajat antara setiap **dua vertex yang tidak bertetangga**.
  - $deg(a) + deg(b) =$ [Blank]
  - $deg(a) + deg(c) =$ [Blank]
  - $deg(c) + deg(d) =$ [Blank]
  - $deg(d) + deg(e) =$ [Blank]
- Berdasarkan **Teorema Ore**, [Blank] disimpulkan bahwa graf $G$ **tidak memiliki** sirkuit hamilton.
- Berdasarkan **Teorema Dirac**, [Blank] disimpulkan bahwa graf $G$ **tidak memiliki** sirkuit hamilton.

## Hint

Count the edges at each vertex. For Ore and Dirac compare the non-adjacent degree sums and the minimum degree with $n = 5$.

## Solution

The edges are $ad, ae, bd, be, bc, ce$, so

$$deg(a) = 2, \quad deg(b) = 3, \quad deg(c) = 2, \quad deg(d) = 2, \quad deg(e) = 3.$$

The degree sum is $2+3+2+2+3 = 12 = 2 \cdot 6$, so the graph has 6 edges.

- **Even and odd degrees:** $a, c, d$ have even degree (3 vertices) and $b, e$ have odd degree (2 vertices).
- **Euler path and circuit:** exactly two odd vertices, so the graph has an Euler path but no Euler circuit. The blanks read "memiliki" and "tidak memiliki".
- **Degrees:** 5 vertices with degrees $2, 3, 2, 2, 3$.
- **Degree sums of non-adjacent pairs:** the non-adjacent pairs are $\{a,b\}$, $\{a,c\}$, $\{c,d\}$ and $\{d,e\}$, with sums $5, 4, 4, 5$.
- **Ore's theorem:** it requires every non-adjacent sum to be at least $n = 5$, but $deg(a)+deg(c) = deg(c)+deg(d) = 4 < 5$. The condition fails, so Ore's theorem gives no conclusion ("belum dapat").
- **Dirac's theorem:** it requires every degree to be at least $n/2 = 2.5$, but the minimum degree is 2. The condition fails, so Dirac's theorem gives no conclusion either.

Neither theorem applies here. In fact the graph does have a Hamilton circuit, for example $a \to d \to b \to c \to e \to a$, which is exactly why "belum dapat" (no conclusion yet) is the right wording: a failed sufficient condition proves nothing.

## Rubric Notes

Point weight printed in the source: 25.00, attempt scored 25.00/25.00 (Question 3, state Correct).

Accepted values (every blank in the review is marked correct), in reading order:

| Blank | Accepted value |
| --- | --- |
| even-degree vertex count | 3 |
| odd-degree vertex count | 2 |
| graph G, Euler path | memiliki |
| graph G, Euler circuit | tidak memiliki |
| vertex count | 5 |
| $deg(a)$, $deg(b)$, $deg(c)$, $deg(d)$, $deg(e)$ | 2, 3, 2, 2, 3 |
| $deg(a)+deg(b)$ | 5 |
| $deg(a)+deg(c)$ | 4 |
| $deg(c)+deg(d)$ | 4 |
| $deg(d)+deg(e)$ | 5 |
| Ore's theorem | belum dapat |
| Dirac's theorem | belum dapat |

The degree values were re-derived from the graph, and exhaustive search in Python confirmed the Hamilton circuit.
