---
id: "dm2-preclass-quiz-01-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 01 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-01"
question_number: 3
question_label: "3"
points: 25
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "25"
  - "24"
  - "49"
  - "49"
  - "15"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 01_ Attempt review.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (25.00/25.00)."
  - "Moodle multianswer with five numeric fill-ins. correct_choice lists the accepted value for each blank in reading order."
  - "The formulas are Moodle MathJax figures, not text. They were recovered from the PDF structure tree alt text, which carries the original TeX, and cross-checked against the values."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan bilangan bulat $a$, $b$, dan $c$ di mana $a \equiv 5 \pmod{17}$, $b \equiv 8 \pmod{17}$, dan $c \equiv a^2+3b \pmod{17}$. Lengkapi langkah-langkah berikut untuk menentukan nilai $c$ dalam bentuk kongruensinya dalam modulo 17.

$a \equiv 5 \pmod{17}$

$a^2 \equiv$ [Blank] $\pmod{17}$ ..... (i)

$b \equiv 8 \pmod{17}$

$3b \equiv$ [Blank] $\pmod{17}$ ..... (ii)

Berdasarkan (i) dan (ii),

$a^2+3b \equiv$ [Blank] $\pmod{17}$

Karena $c \equiv a^2+3b \pmod{17}$, maka dapat ditulis bahwa

$c \equiv$ [Blank] $\pmod{17}$

*Petunjuk: Jawaban di baris ini seharusnya sama dengan jawaban di baris sebelumnya

Berdasarkan langkah perhitungan tersebut, bilangan bulat positif terkecil yang memenuhi $c$ adalah ... [Blank]

## Hint

Work with representatives modulo 17. Square the congruence for $a$, triple the congruence for $b$, then add the two results and reduce.

## Solution

From $a \equiv 5 \pmod{17}$:

$$a^2 \equiv 5^2 = 25 \pmod{17} \quad \text{..... (i)}$$

From $b \equiv 8 \pmod{17}$:

$$3b \equiv 3 \cdot 8 = 24 \pmod{17} \quad \text{..... (ii)}$$

Adding (i) and (ii):

$$a^2+3b \equiv 25 + 24 = 49 \pmod{17}.$$

Since $c \equiv a^2+3b \pmod{17}$, the same residue can be written as $c \equiv 49 \pmod{17}$. Reducing, $49 = 2 \cdot 17 + 15$, so $49 \equiv 15 \pmod{17}$.

The smallest positive integer satisfying $c \equiv 49 \pmod{17}$ is $\boxed{15}$.

## Rubric Notes

Point weight printed in the source: 25.00, attempt scored 25.00/25.00 (Question 3, state Correct).

Official accepted values (all five blanks marked correct in the review, in reading order):

- $a^2 \pmod{17}$: 25
- $3b \pmod{17}$: 24
- $a^2+3b \pmod{17}$: 49
- $c \pmod{17}$: 49
- smallest positive $c$: 15

All values were re-checked with Python and match the chain derived in the Solution.
