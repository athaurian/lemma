---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q07"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 7
question_label: "7"
points: 1
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Rank}(A) = 2$ and $\operatorname{nullity}(A) = 2$'
  - key: "b"
    text: '$\operatorname{Rank}(A) = 1$ and $\operatorname{nullity}(A) = 3$'
  - key: "c"
    text: '$\operatorname{Rank}(A) = 0$ and $\operatorname{nullity}(A) = 3$'
  - key: "d"
    text: '$\operatorname{Rank}(A) = 3$ and $\operatorname{nullity}(A) = 1$'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

Given $A = \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix}$, the CORRECT statement is...

a. $\operatorname{Rank}(A) = 2$ and $\operatorname{nullity}(A) = 2$

b. $\operatorname{Rank}(A) = 1$ and $\operatorname{nullity}(A) = 3$

c. $\operatorname{Rank}(A) = 0$ and $\operatorname{nullity}(A) = 3$

d. $\operatorname{Rank}(A) = 3$ and $\operatorname{nullity}(A) = 1$

## Hint

Row reduce $A$, then use rank-nullity with the number of columns.

## Solution

Let $R_{1}, R_{2}, R_{3}$ be the rows. Since $R_{1} - \tfrac{1}{2}R_{3} = [2, 2, 2, 2] - [2, 0, 0, 0] = [0, 2, 2, 2] = R_{2}$, the rows are dependent. $R_{1}$ and $R_{3}$ are not multiples of each other, so $\operatorname{Rank}(A) = 2$. With four columns,

$$\operatorname{nullity}(A) = 4 - 2 = 2.$$

The answer is **a**. A SymPy check confirms rank 2 and nullity 2.

## Rubric Notes

Moodle review: Question 7, Correct, Mark 1.00 out of 1.00. Accepted answer: Rank(A) = 2 and nullity(A) = 2.
