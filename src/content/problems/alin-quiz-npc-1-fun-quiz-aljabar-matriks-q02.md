---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q02"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: "A matriks nol"
  - key: "B"
    text: "A matriks identitas"
  - key: "C"
    text: "A matriks yang dapat dinyatakan sebagai hasil kali matriks-matriks elementer"
  - key: "D"
    text: "A sembarang matriks"
correct_choice: "C"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
  - "Transcribed as printed: the premise reads B = C. With that premise AB = AC is automatic for every A, while the official solution argues as if A were invertible. The printed key C is kept."
---

## Problem

Diketahui bahwa $AB = AC$ dan $B = C$, maka pasti berlaku...

A. A matriks nol

B. A matriks identitas

C. A matriks yang dapat dinyatakan sebagai hasil kali matriks-matriks elementer

D. A sembarang matriks

## Hint

Test the premise with concrete matrices. If $B = C$, does $AB = AC$ restrict $A$ at all?

## Solution

As printed, the premise $B = C$ makes $AB = AC$ true for every matrix $A$ of the right size, so none of the options is forced. Take $B = C = I$ and let $A$ be the zero matrix, the identity, an invertible matrix or a singular nonzero matrix: the premise is satisfied in every case.

The slide instead argues that $A$ must be invertible, then uses the fact that every invertible matrix is a product of elementary matrices to select C. That argument is circular, because it uses $A^{-1}$ before proving that $A$ is invertible. The printed key is C.

## Rubric Notes

Official answer (verbatim): "Jawaban: C".
