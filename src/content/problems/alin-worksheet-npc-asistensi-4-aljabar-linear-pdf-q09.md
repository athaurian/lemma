---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 9
question_label: "Slide 18"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\{ax+bx^2 \mid a,b \text{ bilangan real}\}$'
  - key: "b"
    text: '$P^2$'
  - key: "c"
    text: '$\{2ax \mid a \text{ bilangan real}\}$'
  - key: "d"
    text: '$\{k \mid k \text{ bilangan real}\}$'
  - key: "e"
    text: "Semua jawaban lainnya benar"
correct_choice: "e"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini yang merupakan subruang dari $P^3$ adalah

a. $\{ax+bx^2 \mid a,b \text{ bilangan real}\}$

b. $P^2$

c. $\{2ax \mid a \text{ bilangan real}\}$

d. $\{k \mid k \text{ bilangan real}\}$

e. Semua jawaban lainnya benar

## Hint

$P^3$ is the vector space of polynomials of degree at most 3. Test each set: does it contain the zero polynomial, and is it closed under addition and scalar multiplication?

## Solution

**Answer: e.** $P^3$ is the space of polynomials of degree at most 3, and each listed set is a subspace:

- a. $\{ax+bx^2\} = \operatorname{span}\{x,x^2\}$.
- b. $P^2$ consists of the polynomials of degree at most 2. This bound is also at most 3, so $P^2 \subseteq P^3$, and $P^2$ is itself a vector space, which makes it a subspace.
- c. $\{2ax\} = \operatorname{span}\{x\}$.
- d. $\{k\}$ is the set of constant polynomials, $P^0 = \operatorname{span}\{1\}$.

Each set contains the zero polynomial and is closed under addition and scalar multiplication, since each is a span or a smaller polynomial space. So all of them are subspaces of $P^3$ and the answer is "Semua jawaban lainnya benar".
