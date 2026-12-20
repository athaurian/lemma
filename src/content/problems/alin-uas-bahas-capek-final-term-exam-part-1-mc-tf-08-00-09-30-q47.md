---
id: "alin-uas-bahas-capek-final-term-exam-part-1-mc-tf-08-00-09-30-q47"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear, Gasal 2020/2021)"
paper_slug: "alin-uas-final-term-part-1-mc-tf"
question_number: 47
question_label: "47"
points: 1
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$T$ is one-to-one'
  - key: 'b'
    text: '$\operatorname{Kernel}(T) = \{0\}$, $0$ is a matrix of size $n \times n$.'
  - key: 'c'
    text: '$\operatorname{Rank}(T) = m$'
  - key: 'd'
    text: '$T$ has an inverse'
correct_choice: 'c'
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 16)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/BAHAS CAPEK Final Term Exam Part 1_ MC _ TF (08.00 - 09.30).pdf (p. 16)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
  - "The symbol m in option c is not defined anywhere in the question. The transpose map on n x n matrices has rank n^2."
---

## Problem

Given function $T$ in the set of all matrices of size $n \times n$ that maps a matrix to its transpose, $T : M \longrightarrow M$ defined as $T(A) = A^{T}$. This is not a property of $T$:

a. $T$ is one-to-one

b. $\operatorname{Kernel}(T) = \{0\}$, $0$ is a matrix of size $n \times n$.

c. $\operatorname{Rank}(T) = m$

d. $T$ has an inverse

## Hint

The transpose map is its own inverse. Work out its kernel and rank on the $n^{2}$-dimensional space of $n \times n$ matrices.

## Solution

$T(A) = A^{T}$ satisfies $T(T(A)) = A$, so $T$ is its own inverse. Hence $T$ is one-to-one (a), $\operatorname{Kernel}(T) = \{0\}$ (b), and $T$ is invertible (d).

Since $T$ is invertible on the $n^{2}$-dimensional space $M_{n \times n}$,

$$\operatorname{Rank}(T) = n^{2},$$

not $m$, which is not even defined in the question. Option c is the exception.

## Rubric Notes

Moodle review: Question 47, Correct, Mark 1.00 out of 1.00. Accepted answer: $\operatorname{Rank}(T) = m$.

