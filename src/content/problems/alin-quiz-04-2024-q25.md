---
id: "alin-quiz-04-2024-q25"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 4 Aljabar Linear (06 Desember 2024)"
paper_slug: "alin-quiz-04-2024"
question_number: 25
question_label: "25"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 4 (06 Desember 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 4 2024 bahas.pdf (p. 1)"
has_diagram: false
---

## Problem

Vektor $u$ dan $v$ merupakan vektor eigen dari $A$ yang bersesuaian dengan nilai eigen yang berbeda; maka $u$ dan $v$ bebas linear.

## Hint

Set $\alpha u + \beta v = 0$ and apply $A$ to it, using the two distinct eigenvalues.

## Solution

Let $Au = \lambda u$ and $Av = \mu v$ with $\lambda \neq \mu$. From $\alpha u + \beta v = 0$, applying $A$ gives $\alpha\lambda u + \beta\mu v = 0$. Subtract $\lambda$ times the first equation to get $\beta(\mu - \lambda)v = 0$. Since $v \neq 0$ and $\mu \neq \lambda$, we get $\beta = 0$, and then $\alpha = 0$. Hence $u$ and $v$ are linearly independent. True.

## Rubric Notes

The official answer key states: "The correct answer is 'True'." (1.00/1.00 marks).

The rubric's slide notes summarise this as: "Jika nilai eigen berbeda: pasti bebas linear" (eigenvectors for distinct eigenvalues are always independent).