---
id: "dm2-preclass-quiz-07-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 07 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-07"
question_number: 3
question_label: "3"
points: 25
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "1 (definisi): a lebih pendek dari b; a adalah kakak tingkat b"
  - "1 (sifat): Irefleksif; Antisimetri; Asimetri; Transitif"
  - "2 (definisi): a mengenal b"
  - "2 (sifat): Refleksif; Simetri"
  - "3 (definisi): a lahir di bulan yang sama dengan b; a mengenal b; a dan b memiliki kakek yang sama"
  - "3 (sifat): Refleksif; Simetri; Transitif"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 7)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 8)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 9)"
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 10)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (25.00/25.00, overall grade 100.00/100.00)."
  - "Three graph parts, each with a definition check-group and a property check-group. The per-option checkbox marks belong to the recorded attempt and were left out of the statement."
  - "The three graph figures are redrawn as TikZ SVGs; every arc was read from 400-600 DPI renders."
  - "The source draws every formula as vector outlines with no text layer. Formulas were transcribed from 300-400 DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

$R_1$, $R_2$ dan $R_3$ merupakan relasi pada himpunan $S = \{\textit{Ani}, \textit{Budi}, \textit{Citra}, \textit{Doni}\}$.

**1. $R_1$ dapat direpresentasikan dengan graf sebagai berikut**

![Directed graph of R1: Ani points to all three others, Budi to Citra and Doni, Citra to Doni](/diagrams/dm2-preclass-quiz-07-q03-fig1.svg)

Tandai definisi $R_1$ yang sesuai dengan graf tersebut (*jawaban benar dapat lebih dari satu*). $(a, b) \in R_1$ jika:

- $a$ lebih pendek dari $b$
- $a$ adalah kakak tingkat $b$
- $a$ lahir di bulan yang sama dengan $b$
- $a$ mengenal $b$
- $a$ dan $b$ memiliki kakek yang sama

$R_1$ bersifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

**2. $R_2$ dapat direpresentasikan dengan graf sebagai berikut**

![Directed graph of R2: loops at every vertex and two-way pairs forming a path through all four names](/diagrams/dm2-preclass-quiz-07-q03-fig2.svg)

Tandai definisi $R_2$ yang sesuai dengan graf tersebut (*jawaban benar dapat lebih dari satu*): $(a, b) \in R_2$ jika:

- $a$ lebih pendek dari $b$
- $a$ adalah kakak tingkat $b$
- $a$ lahir di bulan yang sama dengan $b$
- $a$ mengenal $b$
- $a$ dan $b$ memiliki kakek yang sama

$R_2$ bersifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

**3. $R_3$ dapat direpresentasikan dengan graf sebagai berikut**

![Directed graph of R3: loops everywhere, with the Ani-Budi-Citra block fully joined both ways and Doni isolated](/diagrams/dm2-preclass-quiz-07-q03-fig3.svg)

Tandai definisi $R_3$ yang sesuai dengan graf tersebut (*jawaban benar dapat lebih dari satu*): $(a, b) \in R_3$ jika:

- $a$ lebih pendek dari $b$
- $a$ adalah kakak tingkat $b$
- $a$ lahir di bulan yang sama dengan $b$
- $a$ mengenal $b$
- $a$ dan $b$ memiliki kakek yang sama

$R_3$ bersifat:

- Refleksif
- Irefleksif
- Simetri
- Antisimetri
- Asimetri
- Transitif

## Hint

Read each graph as a set of ordered pairs and test the definitions one by one: a loop $(x, x)$ is needed for a reflexive definition, a two-way pair $(x, y), (y, x)$ with $x \neq y$ contradicts antisymmetry and asymmetry, and transitivity asks whether every path $x \to y \to z$ already has the shortcut $x \to z$.

## Solution

Write each graph as a relation on $S = \{\textit{Ani}, \textit{Budi}, \textit{Citra}, \textit{Doni}\}$.

**1.** $R_1 = \{(\textit{Ani}, \textit{Doni}), (\textit{Ani}, \textit{Budi}), (\textit{Ani}, \textit{Citra}), (\textit{Budi}, \textit{Citra}), (\textit{Budi}, \textit{Doni}), (\textit{Citra}, \textit{Doni})\}$. Every arc goes from a smaller to a larger element of the chain $\textit{Ani} < \textit{Budi} < \textit{Citra} < \textit{Doni}$, so $R_1$ is a strict total order.

- Definitions: since $R_1$ has no loops, only the two strict-order readings fit, namely "lebih pendek dari" and "kakak tingkat". The other three readings need a loop $(x,x)$ or a symmetric pair.
- Properties: Irreflexive (no loops), antisymmetric and asymmetric (no two-way pair), transitive (a chain has every shortcut). It is not reflexive, not symmetric.

**2.** $R_2$ consists of the loops $(x, x)$ for all four elements plus the two-way pairs $\textit{Ani} \leftrightarrow \textit{Budi}$, $\textit{Budi} \leftrightarrow \textit{Citra}$, $\textit{Citra} \leftrightarrow \textit{Doni}$.

- Definitions: loops and symmetry match "mengenal" (mutual acquaintance). The two-way pairs rule out the strict-order readings, and the missing arc from Ani to Citra rules out the equivalence readings.
- Properties: Reflexive and symmetric. It is not irreflexive (loops), not antisymmetric and not asymmetric ($\textit{Ani} \to \textit{Budi}$ and $\textit{Budi} \to \textit{Ani}$), and not transitive ($\textit{Ani} \to \textit{Budi}$ and $\textit{Budi} \to \textit{Citra}$, but $\textit{Ani} \not\to \textit{Citra}$).

**3.** $R_3$ consists of the loops $(x, x)$ for all four elements plus every two-way pair among $\textit{Ani}$, $\textit{Budi}$, $\textit{Citra}$.

- Definitions: this is an equivalence relation with classes $\{\textit{Ani}, \textit{Budi}, \textit{Citra}\}$ and $\{\textit{Doni}\}$, so "lahir di bulan yang sama", "memiliki kakek yang sama" and (mutual) "mengenal" all fit.
- Properties: Reflexive, symmetric, transitive. It is not irreflexive (loops), and not antisymmetric or asymmetric ($\textit{Ani} \to \textit{Budi}$ and $\textit{Budi} \to \textit{Ani}$).

## Rubric Notes

Point weight printed in the source: 25.00, attempt scored 25.00/25.00 (Question 3, state Correct). Each definition group and each property group is marked 1.00 out of 1.00.

Official correct answers, per part:

1. Definisi: a lebih pendek dari b dan a adalah kakak tingkat b. Sifat: Irefleksif, Antisimetri, Asimetri, Transitif.
2. Definisi: a mengenal b. Sifat: Refleksif, Simetri.
3. Definisi: a lahir di bulan yang sama dengan b, a mengenal b, dan a dan b memiliki kakek yang sama. Sifat: Refleksif, Simetri, Transitif.

All properties were re-checked with Python from the edge sets read off the graphs, and the verdicts match the review.
