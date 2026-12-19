---
id: "dm2-preclass-quiz-09-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 09 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-09"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 9_ Attempt review.pdf (pp. 3-5)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (15.00/15.00, overall grade 100.00/100.00). Each item prints Mark 1.00 out of 1.00."
  - "The Hasse diagram is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-09-q04-fig1.tex) and compared against the source crop."
  - "Each item is a checkbox list over the elements a-f (plus Tidak ada where printed). The option lists are omitted and the printed keys are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diagram hasse berikut merepresentasikan sebuah poset.

![Hasse diagram of the poset](/diagrams/dm2-preclass-quiz-09-q04-fig1.svg)

1. Pilih semua yang merupakan elemen minimal dari poset tersebut.
2. Pilih semua yang merupakan elemen maksimal dari poset tersebut.
3. Pilih yang merupakan elemen terkecil poset tersebut.
4. Pilih yang merupakan elemen terbesar poset tersebut.
5. Pilih semua yang merupakan batas bawah dari $\{c,d\}$.
6. Pilih semua yang merupakan batas atas dari $\{c,d\}$.
7. Pilih yang merupakan batas bawah terbesar dari $\{c,d\}$.
8. Pilih yang merupakan batas atas terkecil dari $\{c,d\}$.
9. Poset tersebut merupakan sebuah lattice.

## Hint

Read the covering relations off the diagram and take their transitive closure. An element is minimal when nothing lies below it, a lower bound of $\{c,d\}$ lies below both $c$ and $d$, and a lattice requires a least upper bound and a greatest lower bound for every pair.

## Solution

The diagram has the covering relations $a \prec c$, $b \prec c$, $c \prec d$, $d \prec e$ and $d \prec f$. Its transitive closure gives $a,b \le c \le d \le e,f$ together with the relations obtained by transitivity.

1. **Minimal elements:** $a$ and $b$. Nothing lies below either of them.
2. **Maximal elements:** $e$ and $f$. Nothing lies above either of them.
3. **Smallest element:** tidak ada. No element lies below all others, since $a$ and $b$ are incomparable.
4. **Greatest element:** tidak ada. $e$ and $f$ are incomparable.
5. **Lower bounds of $\{c,d\}$:** $a$, $b$ and $c$. These are exactly the elements $x$ with $x \le c$ and $x \le d$.
6. **Upper bounds of $\{c,d\}$:** $d$, $e$ and $f$.
7. **Greatest lower bound of $\{c,d\}$:** $c$, the largest of $a$, $b$, $c$.
8. **Least upper bound of $\{c,d\}$:** $d$, the smallest of $d$, $e$, $f$.
9. **Lattice:** Salah. For example $e$ and $f$ have no upper bound at all, so their least upper bound does not exist.

## Rubric Notes

Point weight printed in the source: Question 4, Mark 15.00 out of 15.00 (Correct). Each item prints Mark 1.00 out of 1.00.

Official correct answers (verbatim from the review):

1. $a$, $b$
2. $e$, $f$
3. Tidak ada
4. Tidak ada
5. $a$, $b$, $c$
6. $d$, $e$, $f$
7. $c$
8. $d$
9. Salah

Every answer was re-derived from the Hasse diagram and agrees with the printed key.
