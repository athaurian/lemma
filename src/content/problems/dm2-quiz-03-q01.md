---
id: "dm2-quiz-03-q01"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Matematika Diskret 2 - Relations"
paper_slug: "dm2-quiz-03"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (pp. 1-2)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (pp. 1-2)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The statement is recovered from the solution sheet, which restates it on page 1."
  - "The paper prints only the date (Rabu, 3 Mei 2023); academic year and term are inferred from it as 2022/2023 Even."
  - "The two given graph representations are images in the source. They were redrawn in TikZ and checked against high-DPI renders of the page; the graph of S keeps the two parallel arcs from a to b exactly as printed."
  - "The rubric graph answer on page 2 omits the self-loops of the matrix answer; see the Verification Note."
---

## Problem

1. Diketahui $R$ dan $S$ adalah relasi pada himpunan $A = \{a, b, c, d\}$. Representasi graf untuk relasi $R$ adalah sebagai berikut.

![Directed graph of R: loops at a, b and d, with arrows in both directions between a and b, a and c, and b and c](/diagrams/dm2-quiz-03-q01-fig1.svg)

Representasi graf untuk relasi $S$ adalah sebagai berikut.

![Directed graph of S: a loop at every vertex, two parallel arcs from a to b, an edge from c to a and an edge from c to d](/diagrams/dm2-quiz-03-q01-fig2.svg)

Tuliskan representasi matriks dan graf untuk relasi yang merepresentasikan $S \circ R$.

## Hint

Write the adjacency matrices of $R$ and $S$ with rows and columns in the order $a, b, c, d$, then combine them entrywise with the Boolean product: $(S \circ R)(x, z)$ is true exactly when $x\,R\,y$ and $y\,S\,z$ for at least one $y$.

## Solution

Reading the arrows of each graph (a loop counts as $(x, x)$):

$$R = \{(a,a),(a,b),(a,c),(b,a),(b,b),(b,c),(c,a),(c,b),(d,d)\},$$

$$S = \{(a,a),(a,b),(b,b),(c,a),(c,c),(c,d),(d,d)\}.$$

The two arcs from $a$ to $b$ in the graph of $S$ both represent the single pair $(a,b)$, so they do not change $S$. In matrix form, with rows (from) and columns (to) ordered $a, b, c, d$:

$$M_R = \begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad M_S = \begin{bmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

By definition $(S \circ R)(x, z) \iff \exists y\, (x\,R\,y \land y\,S\,z)$, so $M_{S \circ R} = M_R \odot M_S$ (Boolean product). Row by row:

- $x = a$: $R(a) = \{a, b, c\}$, and rows $a, b, c$ of $M_S$ combine to $1111$.
- $x = b$: $R(b) = \{a, b, c\}$, again $1111$.
- $x = c$: $R(c) = \{a, b\}$, giving $1100$.
- $x = d$: $R(d) = \{d\}$, giving $0001$.

Hence

$$M_{S \circ R} = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix},$$

which agrees with the matrix printed in the source. The corresponding graph has loops at $a$, $b$ and $d$, arrows in both directions between $a$ and $b$ and between $a$ and $c$, and the arrows $a \to d$, $b \to c$, $b \to d$ and $c \to b$:

![Directed graph of S composed with R: loops at a, b and d, both arrows between a and b and between a and c, and arrows a to d, b to c, b to d and c to b](/diagrams/dm2-quiz-03-q01-fig3.svg)

## Rubric Notes

Official solution sheet, Kuis 3, pp. 1-2. No point weights are printed.

**Representasi matriks** (printed as an image on p. 1), transcribed:

$$\begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

**Representasi graf** (printed as an image on p. 2), transcribed as directed edges on $a, b, c, d$:

$$\{(a,b),(b,a),(a,c),(c,a),(a,d),(b,d),(b,c),(c,b)\}$$

[Verification Note: The graph answer omits the self-loops $(a,a)$, $(b,b)$ and $(d,d)$: it is exactly the matrix answer with the diagonal removed. The matrix answer is correct, since it equals the Boolean product $M_R \odot M_S$ (checked with Python).]