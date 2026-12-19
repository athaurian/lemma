---
id: "dm2-uas-reg-uas-q03"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 3
question_label: "3"
points: 15
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (pp. 4-5)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): Question 3, Mark 15.00 out of 15.00 (Correct). The review prints the official answer for every item."
  - "The Hasse diagram is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-uas-reg-uas-q03-fig1.tex) and compared against the source crop."
  - "Each item is a checkbox list over the elements of A, shuffled per item. The option lists are omitted and the printed keys are recorded in Rubric Notes."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Diberikan himpunan $A = \{a,b,c,d,e,f,g,h,i,j\}$ dan sebuah Poset $(A,R)$ yang dinyatakan dalam diagram hasse berikut.

![Hasse diagram of the poset (A, R)](/diagrams/dm2-uas-reg-uas-q03-fig1.svg)

Jawablah pertanyaan-pertanyaan berikut.

1. Elemen minimumnya adalah [Blank]
2. Elemen maksimumnya adalah [Blank]
3. Elemen terbesarnya adalah [Blank]
4. Elemen terkecilnya adalah [Blank]
5. Semua batas atas dari $f, h$ adalah [Blank]
6. Batas atas terkecil dari $f, g$ adalah [Blank]
7. Semua batas bawah dari $a, e, d$ adalah [Blank]
8. Batas bawah terbesar dari $a, e, d$ adalah [Blank]
9. Elemen-elemen yang incomparable dengan $d$ adalah [Blank]

## Hint

Read the covering relations off the diagram: $x$ lies below $y$ when an upward path leads from $x$ to $y$. Minimal elements have nothing below them, maximal elements have nothing above them, and an upper bound of a set lies above every member of it.

## Solution

The Hasse diagram has these cover relations (lower element first):

$$\{(a,c),(c,b),(e,c),(f,c),(e,d),(f,d),(h,e),(i,f),(i,g),(j,h),(j,i)\}$$

Equivalently, the comparabilities below each element are: $a < c < b$, $e < c < b$ and $e < d$, $f < c < b$ and $f < d$, $h < e < c < b$ and $h < e < d$, $i < f$ and $i < g$, and $j < h$, $j < i$.

1. **Minimum elements:** $a$ and $j$, since nothing lies below them.
2. **Maximum elements:** $b$, $d$ and $g$, since nothing lies above them.
3. **Greatest element:** tidak ada. No element lies above all others ($b$, $d$ and $g$ are mutually incomparable).
4. **Least element:** tidak ada. No element lies below all others ($a$ and $j$ are incomparable).
5. **Upper bounds of $f, h$:** $b, c, d$, since the elements above $f$ are $c, d, b$ and those above $h$ are $e, c, b, d$.
6. **Least upper bound of $f, g$:** tidak ada. $g$ is maximal and $f \not\le g$, so no common upper bound exists.
7. **Lower bounds of $a, e, d$:** tidak ada. $a$ has only itself below, while the elements below $e$ are $e, h, j$ and those below $d$ are $d, e, f, h, i, j$, and the intersection is empty.
8. **Greatest lower bound of $a, e, d$:** tidak ada, because the set of common lower bounds is empty (item 7).
9. **Incomparable with $d$:** $a, b, c, g$. $d$ is comparable with $e, f, h, i, j$ (they lie below it), while it is above none of $a, b, c, g$ and below none of them either.

## Rubric Notes

Point weight printed in the source: Question 3, Mark 15.00 out of 15.00 (Correct). Each item prints Mark 1.00 out of 1.00.

Official correct answers (verbatim from the review):

1. $a$, $j$
2. $b$, $d$, $g$
3. tidak ada
4. tidak ada
5. $b$, $c$, $d$
6. tidak ada
7. tidak ada
8. tidak ada
9. $a$, $b$, $c$, $g$

Every answer was re-derived from the Hasse diagram and agrees with the printed key.
