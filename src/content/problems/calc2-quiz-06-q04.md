---
id: "calc2-quiz-06-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 6 Kalkulus 2 (24 April 2026) - Kode A dan B"
paper_slug: "calc2-quiz-06"
question_number: 4
question_label: "B-1"
points: 35
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 6 Kode B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 6 Kode B.pdf (p. 1)"
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Kode A and Kode B are two versions of one quiz, filed under one paper slug with labels A-1 to B-3."
  - "Academic year and term inferred from the printed date (24 April 2026) as 2025/2026 Even."
  - "The official sketch was redrawn as monochrome TikZ (pipeline/diagrams_src/calc2-quiz-06-q04-fig1.tex) and compared against the source crop."
---

## Problem

1. [35 poin] Sketsalah kurva ketinggian $z = k$ dari fungsi berikut untuk nilai $k$ yang diberikan:

$$z = \ln(9x^{2} + y^{2} + 1), \quad k = \ln(10), \ln(37), \ln(82)$$

## Hint

A level curve $z = k$ collects the points where the function equals $k$. Exponentiate both sides to clear the logarithm, then read each result as an ellipse $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$.

## Solution

Set $z = k$ and exponentiate both sides to clear the logarithm:

$$k = \ln(9x^{2} + y^{2} + 1) \Rightarrow e^{k} = 9x^{2} + y^{2} + 1 \Rightarrow 9x^{2} + y^{2} = e^{k} - 1.$$

Each given value of $k$ then gives an ellipse:

- $k = \ln(10)$: $9x^{2} + y^{2} = 9$, that is $x^{2} + \frac{y^{2}}{9} = 1$, with $x$-intercepts $\pm 1$ and $y$-intercepts $\pm 3$.
- $k = \ln(37)$: $9x^{2} + y^{2} = 36$, that is $\frac{x^{2}}{4} + \frac{y^{2}}{36} = 1$, with intercepts $\pm 2$ and $\pm 6$.
- $k = \ln(82)$: $9x^{2} + y^{2} = 81$, that is $\frac{x^{2}}{9} + \frac{y^{2}}{81} = 1$, with intercepts $\pm 3$ and $\pm 9$.

The curves are nested ellipses centered at the origin, three times as tall as they are wide:

![Nested level-curve ellipses for k = ln(10), ln(37), ln(82)](/diagrams/calc2-quiz-06-q04-fig1.svg)

## Rubric Notes

Official solution, transcribed from the solution sheet (math in KaTeX):

Substitusi $z = k$:

$$k = \ln(9x^{2} + y^{2} + 1)$$

Untuk menghilangkan fungsi logaritma natural, aplikasikan eksponensial basis $e$ pada kedua ruas:

$$e^{k} = 9x^{2} + y^{2} + 1$$

Kurangkan 1 dari kedua ruas untuk mengisolasi variabel $x$ dan $y$:

$$e^{k} - 1 = 9x^{2} + y^{2}$$

Substitusikan masing-masing nilai $k$ yang diberikan ke dalam persamaan umum yang telah diturunkan. Untuk $k = \ln(10)$, substitusi nilai $k$ ke persamaan $e^{k} - 1 = 9x^{2} + y^{2}$:

$$e^{\ln(10)} - 1 = 9x^{2} + y^{2}$$

$$9 = 9x^{2} + y^{2}$$

$$x^{2} + \frac{y^{2}}{9} = 1$$

Dengan cara yang sama, kita dapat persamaan kartesius untuk nilai $k$ yang lain:

- $k = \ln(37)$: $\frac{x^{2}}{4} + \frac{y^{2}}{36} = 1$
- $k = \ln(82)$: $\frac{x^{2}}{9} + \frac{y^{2}}{81} = 1$

Sketsa kurva ketinggian: the official sketch is reproduced as a monochrome redrawing in the Solution section.
